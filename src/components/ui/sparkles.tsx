"use client";

import React, { useId } from "react";
import { Particles, ParticlesProvider, useParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { cn } from "../../utils/utils";

type SparklesProps = {
  id?: string;
  className?: string;
  background?: string;
  particleColor?: string;
  particleDensity?: number;
  speed?: number;
  minSize?: number;
  maxSize?: number;
};

const SparklesInner = (props: SparklesProps & { generatedId: string }) => {
  const { loaded } = useParticlesProvider();
  const {
    id,
    generatedId,
    background,
    particleColor,
    particleDensity,
    speed,
    minSize,
    maxSize,
  } = props;

  if (!loaded) return null;

  return (
    <Particles
      id={id || generatedId}
      className={cn("w-full h-full pointer-events-none opacity-100")}
      options={{
        background: { color: { value: background || "transparent" } },
        fullScreen: { enable: false, zIndex: 1 },
        fpsLimit: 120,
        interactivity: {
          events: {
            onClick: { enable: true, mode: "push" },
            onHover: { enable: false, mode: "repulse" },
            resize: true as any,
          },
          modes: { push: { quantity: 4 }, repulse: { distance: 200, duration: 0.4 } },
        },
        particles: {
          color: { value: particleColor || "#ffffff" },
          number: {
            density: { enable: true, width: 400, height: 400 },
            value: particleDensity || 120,
          },
          move: { enable: true, speed: 2, direction: "none", random: false, straight: false },
          opacity: { value: { min: 0.1, max: 1 }, animation: { enable: true, speed: speed || 4 } },
          size: {
            value: { min: minSize || 1, max: maxSize || 3 },
          },
        },
        detectRetina: true,
      }}
    />
  );
};

export const SparklesCore = (props: SparklesProps) => {
  const generatedId = useId();

  return (
    <div className={cn("relative w-full h-full", props.className)}>
      <ParticlesProvider init={async (engine) => {
        await loadSlim(engine);
      }}>
        <SparklesInner {...props} generatedId={generatedId} />
      </ParticlesProvider>
    </div>
  );
};
