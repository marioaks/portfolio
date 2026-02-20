import { GrainGradient } from '@paper-design/shaders-react';
import { useState, type CSSProperties } from 'react';

const shaderStyle: CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
};

const SHADERS = [
  {
    name: 'Blob — Warm Cream',
    render: () => (
      <GrainGradient
        colorBack="#faf8f5"
        colors={['#e8ddd0', '#d0c5b8', '#c0b5a8', '#f0e5d8']}
        softness={0.85}
        intensity={0.5}
        noise={0.4}
        shape="blob"
        speed={0.15}
        style={{ ...shaderStyle, opacity: 0.6 }}
      />
    ),
  },
  {
    name: 'Blob — Cool Fog',
    render: () => (
      <GrainGradient
        colorBack="#f4f5f6"
        colors={['#c5c8cc', '#b0b5bb', '#d0d3d8', '#a8adb5', '#dcdfe3']}
        softness={0.9}
        intensity={0.45}
        noise={0.5}
        shape="blob"
        speed={0.08}
        style={{ ...shaderStyle, opacity: 0.55 }}
      />
    ),
  },
  {
    name: 'Blob — Warm Cream Deep',
    render: () => (
      <GrainGradient
        colorBack="#f7f3ee"
        colors={['#ddd0c0', '#c4b5a2', '#b8a890', '#e8dcd0', '#cfc0aa']}
        softness={0.7}
        intensity={0.65}
        noise={0.35}
        shape="blob"
        speed={0.2}
        style={{ ...shaderStyle, opacity: 0.6 }}
      />
    ),
  },
  {
    name: 'Blob — Cool Fog Dense',
    render: () => (
      <GrainGradient
        colorBack="#f0f1f3"
        colors={['#b8bcc2', '#a0a6ad', '#c8ccd2', '#949aa2', '#d4d8dd']}
        softness={0.8}
        intensity={0.55}
        noise={0.55}
        shape="blob"
        speed={0.12}
        style={{ ...shaderStyle, opacity: 0.6 }}
      />
    ),
  },
  {
    name: 'Wave — Parchment',
    render: () => (
      <GrainGradient
        colorBack="#f8f4ef"
        colors={['#c8b8a5', '#b5a590', '#a89880', '#ddd0c0']}
        softness={0.9}
        intensity={0.8}
        noise={0.9}
        shape="wave"
        speed={0.7}
        style={{ ...shaderStyle, opacity: 0.5, mixBlendMode: 'luminosity' }}
      />
    ),
  },
  {
    name: 'Wave — Parchment Lively',
    render: () => (
      <GrainGradient
        colorBack="#f8f4ef"
        colors={['#c8b8a5', '#b5a590', '#a89880', '#ddd0c0', '#bfad98']}
        softness={0.6}
        intensity={0.4}
        noise={0.5}
        shape="wave"
        speed={0.25}
        style={{ ...shaderStyle, opacity: 0.65 }}
      />
    ),
  },
  {
    name: 'Wave — Parchment Textured',
    render: () => (
      <GrainGradient
        colorBack="#f5f0ea"
        colors={['#c0ad98', '#ae9a82', '#d4c4b0', '#a08e78', '#cbbaa5']}
        softness={0.5}
        intensity={0.35}
        noise={0.8}
        shape="wave"
        speed={0.15}
        style={{ ...shaderStyle, opacity: 0.6 }}
      />
    ),
  },
  {
    name: 'Wave — Cool Fog',
    render: () => (
      <GrainGradient
        colorBack="#f2f3f5"
        colors={['#c0c4ca', '#aab0b8', '#d0d4da', '#a0a6ae', '#d8dce2']}
        softness={0.7}
        intensity={0.25}
        noise={0.6}
        shape="wave"
        speed={0.1}
        style={{ ...shaderStyle, opacity: 0.6 }}
      />
    ),
  },
  {
    name: 'Wave — Cool Fog Lively',
    render: () => (
      <GrainGradient
        colorBack="#f0f2f4"
        colors={['#b8bdc5', '#a4aab3', '#ccd1d8', '#969da6', '#d5dae0']}
        softness={0.55}
        intensity={0.4}
        noise={0.5}
        shape="wave"
        speed={0.28}
        style={{ ...shaderStyle, opacity: 0.6 }}
      />
    ),
  },
];

export default function HeroShader() {
  const [index, setIndex] = useState(0);

  return (
    <>
      {SHADERS[index].render()}

      {/* Dev shader selector — remove before deploy */}
      <div
        style={{
          position: 'fixed',
          top: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          display: 'flex',
          gap: '0.375rem',
          alignItems: 'center',
          pointerEvents: 'auto',
          flexWrap: 'wrap' as const,
          justifyContent: 'center',
          maxWidth: '90vw',
        }}
      >
        {SHADERS.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setIndex(i)}
            style={{
              fontFamily: "'SF Mono', ui-monospace, monospace",
              fontSize: '0.5625rem',
              letterSpacing: '0.04em',
              padding: '0.25rem 0.4rem',
              border: '1px solid',
              borderColor: i === index ? '#2a2722' : '#e0ddd8',
              background: i === index ? '#2a2722' : 'rgba(250,248,245,0.85)',
              color: i === index ? '#faf8f5' : '#8a8580',
              cursor: 'pointer',
              textTransform: 'uppercase' as const,
              whiteSpace: 'nowrap' as const,
            }}
          >
            {String(i + 1).padStart(2, '0')} {s.name}
          </button>
        ))}
      </div>
    </>
  );
}
