export default function FrameCorners() {
  return (
    <>
      {/* CustomBorderRadius Bottom left corner */}
      <div className="absolute bottom-3 left-3 -rotate-90 z-70">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
            fill="var(--color-neutral)"
          ></path>
        </svg>
      </div>
      {/* CustomBorderRadius top right corner */}
      <div className="absolute top-3 right-3 rotate-90 hidden sm:block z-70">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
            fill="var(--color-neutral)"
          ></path>
        </svg>
      </div>
    </>
  );
}
