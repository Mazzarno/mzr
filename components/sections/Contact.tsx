"use client";
import {
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";
import AnimatedText from "../core/AnimatedText";

const CONTACT_EMAIL = "contact@alexis-germain.fr";

// Netlify reconnaît le formulaire grâce à public/__forms.html : garder les mêmes
// champs des deux côtés. Le sujet s'appelle « topic », car Netlify se sert d'un
// champ « subject » comme objet de l'e-mail de notification.
const FORM_ENDPOINT = "/__forms.html";
const FORM_NAME = "contact";
const HONEYPOT = "bot-field";
const EMPTY_FORM = { name: "", email: "", topic: "", message: "" };
const FIELDS = ["name", "email", "topic", "message"] as const;
const MESSAGE_MAX = 5000;
const SEND_TIMEOUT = 30000;

type FieldName = (typeof FIELDS)[number];
type FieldErrors = Partial<Record<FieldName, string>>;

const validate = (values: typeof EMPTY_FORM): FieldErrors => {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "nameError";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "emailError";
  }
  if (!values.topic) errors.topic = "subjectError";
  if (!values.message.trim()) errors.message = "messageError";
  else if (values.message.trim().length > MESSAGE_MAX) {
    errors.message = "messageTooLong";
  }
  return errors;
};

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const EmailLink = ({ children }: { children: ReactNode }) => (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="font-semibold underline underline-offset-4"
  >
    {children}
  </a>
);

const Field = ({
  name,
  label,
  error,
  children,
}: {
  name: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}) => (
  <div className="space-y-2">
    <label htmlFor={name} className="label">
      {label}
    </label>
    {children}
    {error && (
      <p
        id={`${name}-error`}
        className="w-fit rounded-lg bg-base-100 px-3 py-1 text-sm text-[color-mix(in_oklab,var(--color-error)_50%,var(--color-base-content))]"
      >
        {error}
      </p>
    )}
  </div>
);

// Amène le message à l'écran dès qu'il apparaît.
const revealOnMount = (element: HTMLElement | null) => {
  element?.scrollIntoView({ block: "nearest" });
};

const ContactForm = () => {
  const t = useTranslations("contact");
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const isSending = useRef(false);
  const sendTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  useEffect(() => () => clearTimeout(sendTimer.current), []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus((current) => (current === "sending" ? current : "idle"));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending.current) return;
    const form = e.currentTarget;

    const found = validate(values);
    // Rendu immédiat : le message est déjà lié au champ quand il reçoit le focus.
    flushSync(() => {
      setErrors(found);
      setStatus("idle");
    });
    const firstInvalid = FIELDS.find((name) => found[name]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }
    // Champ piège rempli : rien ne part. Netlify applique la même règle.
    if (new FormData(form).get(HONEYPOT)) {
      setStatus("error");
      return;
    }

    isSending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    sendTimer.current = setTimeout(() => controller.abort(), SEND_TIMEOUT);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": FORM_NAME,
          [HONEYPOT]: "",
          name: values.name.trim(),
          email: values.email.trim(),
          topic: values.topic,
          message: values.message.trim(),
        }).toString(),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      // Garde ce qui a été modifié pendant l'envoi.
      setValues((current) => (current === values ? EMPTY_FORM : current));
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(sendTimer.current);
      isSending.current = false;
    }
  };

  const fieldProps = (name: FieldName) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    required: true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    whileHover: { scale: 1.02 },
    transition: { duration: 0.2 },
  });
  // 16 px au toucher : en dessous, Safari sur iPhone zoome à la saisie.
  const fieldClass = (base: string, invalid: string, name: FieldName) =>
    `${base} w-full max-md:text-base pointer-coarse:text-base ${errors[name] ? invalid : ""}`;
  const errorText = (name: FieldName) => errors[name] && t(errors[name]);
  const email = (chunks: ReactNode) => <EmailLink>{chunks}</EmailLink>;
  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <p className="text-center text-sm text-base-content">{t("required")}</p>
      <input
        type="text"
        name={HONEYPOT}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field name="name" label={t("name")} error={errorText("name")}>
          <motion.input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            maxLength={100}
            className={fieldClass("input input-bordered", "input-error", "name")}
          />
        </Field>
        <Field name="email" label={t("email")} error={errorText("email")}>
          <motion.input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder={t("emailPlaceholder")}
            className={fieldClass("input input-bordered", "input-error", "email")}
          />
        </Field>
      </div>
      <Field name="topic" label={t("subject")} error={errorText("topic")}>
        <motion.select
          {...fieldProps("topic")}
          className={fieldClass(
            "select select-bordered",
            "select-error",
            "topic"
          )}
        >
          <option value="" disabled>
            {t("subjectPlaceholder")}
          </option>
          <option value="projet">{t("project")}</option>
          <option value="collaboration">{t("collaborate")}</option>
          <option value="question">{t("question")}</option>
          <option value="autre">{t("other")}</option>
        </motion.select>
      </Field>
      <Field name="message" label={t("message")} error={errorText("message")}>
        <motion.textarea
          {...fieldProps("message")}
          rows={6}
          placeholder={t("messagePlaceholder")}
          className={fieldClass(
            "textarea textarea-bordered",
            "textarea-error",
            "message"
          )}
        />
      </Field>
      <div className="pt-2 flex flex-col items-center">
        {/* aria-disabled plutôt que disabled : le bouton garde le focus et ses couleurs. */}
        <motion.button
          type="submit"
          aria-disabled={sending}
          className="btn btn-primary btn-lg px-8 rounded-full shadow-lg inline-grid"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Les deux textes occupent la même case : la largeur ne bouge pas. */}
          <span
            className={`col-start-1 row-start-1 ${sending ? "invisible" : ""}`}
          >
            {t("send")}
          </span>
          <span
            className={`col-start-1 row-start-1 flex items-center justify-center gap-2 ${sending ? "" : "invisible"}`}
          >
            <span className="loading loading-spinner loading-sm" />
            {t("sending")}
          </span>
        </motion.button>
        <div role="status">
          {sending && <span className="sr-only">{t("sending")}</span>}
          {status === "success" && (
            <motion.div
              ref={revealOnMount}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 alert alert-success max-w-lg scroll-my-16 [--alert-color:color-mix(in_oklab,var(--color-success)_90%,black)]"
            >
              {t("success")}
            </motion.div>
          )}
        </div>
        <div role="alert">
          {status === "error" && (
            <motion.div
              ref={revealOnMount}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 alert alert-error max-w-lg scroll-my-16 [--alert-color:color-mix(in_oklab,var(--color-error)_90%,black)]"
            >
              <p>{t.rich("error", { email })}</p>
            </motion.div>
          )}
        </div>
      </div>
      <div className="space-y-2 rounded-lg bg-base-100 p-4 text-sm">
        <p>{t("privacyUse")}</p>
        <p>{t.rich("privacyRights", { email })}</p>
      </div>
    </form>
  );
};

const CopyEmailButton = () => {
  const t = useTranslations("contact");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopy = useCallback(async () => {
    clearTimeout(resetTimer.current);
    // Vide la zone d'annonce : un second échec est ainsi annoncé lui aussi.
    setCopyState("idle");
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
      resetTimer.current = setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("error");
    }
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="btn btn-outline btn-xs gap-2"
      >
        {copyState === "copied" ? <Check size={14} /> : <Copy size={14} />}
        {copyState === "copied" ? t("copied") : t("copy")}
      </button>
      <span
        role="status"
        className={copyState === "error" ? "basis-full" : "sr-only"}
      >
        {copyState === "copied" && t("copied")}
        {copyState === "error" && (
          <span className="inline-block rounded-lg bg-base-100 px-3 py-1 text-sm">
            {t("copyError")}
          </span>
        )}
      </span>
    </>
  );
};

const Contact = () => {
  const t = useTranslations("contact");
  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="max-w-2xl mx-auto"
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6 text-center"
            variants={fadeIn}
            custom={0}
          >
            <AnimatedText translationKey="home.ctaTitle" animated={true} />
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto mt-4 mb-8 text-center"
            variants={fadeIn}
            custom={1}
          >
            <AnimatedText translationKey="home.ctaText" animated={false} />
          </motion.p>
          <ContactForm />
          <div className="mt-8 pt-6 flex flex-col items-center gap-3 text-center">
            <p className="text-base sm:text-lg md:text-xl text-base-content/70">
              {t("emailHint")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <EmailLink>{CONTACT_EMAIL}</EmailLink>
              <CopyEmailButton />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
