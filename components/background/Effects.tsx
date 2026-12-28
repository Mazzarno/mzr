"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BlendFunction,
  ChromaticAberrationEffect,
  EffectComposer,
  EffectPass,
  NoiseEffect,
  RenderPass,
  VignetteEffect,
} from "postprocessing";
import { HalfFloatType, NoToneMapping, Vector2 } from "three";

// Appelle `postprocessing` directement : la surcouche React ajoute au site
// l'effet N8AO (66 Ko), qui ne sert pas ici.
export default function Effects() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const dpr = useThree((state) => state.viewport.dpr);
  const composerRef = useRef<EffectComposer | null>(null);

  useEffect(() => {
    const { autoClear, toneMapping } = gl;
    const composer = new EffectComposer(gl, {
      frameBufferType: HalfFloatType,
      multisampling: 4,
    });
    const noise = new NoiseEffect({
      premultiply: true,
      blendFunction: BlendFunction.SOFT_LIGHT,
    });
    noise.blendMode.opacity.value = 0.015;

    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(
      new EffectPass(
        camera,
        new ChromaticAberrationEffect({
          offset: new Vector2(0.0005, 0.0005),
          radialModulation: false,
          modulationOffset: 0,
        }),
        noise,
        new VignetteEffect({ offset: 0.5, darkness: 0.3 })
      )
    );
    gl.toneMapping = NoToneMapping;
    composerRef.current = composer;

    // Rend les textures à la carte graphique et remet le rendu simple.
    return () => {
      composerRef.current = null;
      composer.dispose();
      gl.autoClear = autoClear;
      gl.toneMapping = toneMapping;
    };
  }, [gl, scene, camera]);

  useEffect(() => {
    composerRef.current?.setSize(size.width, size.height);
  }, [gl, scene, camera, size, dpr]);

  useFrame((_, delta) => composerRef.current?.render(delta), 1);

  return null;
}
