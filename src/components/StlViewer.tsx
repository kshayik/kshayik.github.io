import React, { Component, ReactNode, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Center, Html, useGLTF } from '@react-three/drei';

// ─── Error Boundary ───────────────────────────────────────────────────────────
interface EBProps { children: ReactNode; fallback: ReactNode; }
interface EBState { hasError: boolean; }
class ErrorBoundary extends Component<EBProps, EBState> {
  constructor(props: EBProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(err: unknown) { console.error('[StlViewer]', err); }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

// ─── Loading spinner ──────────────────────────────────────────────────────────
function LoadingSpinner({ isLight }: { isLight: boolean }) {
  return (
    <Html center>
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        color: isLight ? '#5C4B37' : '#B0A596', fontFamily: 'monospace', fontSize: 11,
      }}>
        <div style={{
          width: 28, height: 28,
          border: `2px solid ${isLight ? '#D6C7B2' : '#2A2016'}`,
          borderTop: '2px solid #D97706', borderRadius: '50%',
          animation: 'spin 0.9s linear infinite',
        }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        Loading assembly…
      </div>
    </Html>
  );
}

// ─── GLB model ───────────────────────────────────────────────────────────────
function GlbModel({
  url,
  rotation,
}: {
  url: string;
  rotation: [number, number, number];
}) {
  const { scene } = useGLTF(url);
  return <Center rotation={rotation}><primitive object={scene} /></Center>;
}

// ─── Fallback UI ──────────────────────────────────────────────────────────────
function ViewerFallback({ message, isLight }: { message: string; isLight: boolean }) {
  return (
    <div className={`w-full h-full flex flex-col items-center justify-center gap-3 ${isLight ? 'bg-[#F5EFE6]' : 'bg-[#110D09]'}`}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={isLight ? '#A89882' : '#5C4A36'} strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
      <span className={`text-xs font-mono text-center px-4 ${isLight ? 'text-[#756552]' : 'text-[#8C8172]'}`}>{message}</span>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function StlViewer({
  folder,
  cameraPosition = [0, 0, 150],
  modelRotation = [0, 0, 0],
  theme = 'dark',
}: {
  folder: string;
  cameraPosition?: [number, number, number];
  modelRotation?: [number, number, number];
  theme?: 'dark' | 'light';
}) {
  const glbUrl = `/assets/models/${folder}/assembly.glb`;
  const isLight = theme === 'light';

  return (
    <ErrorBoundary fallback={<ViewerFallback message="3D viewer encountered an error." isLight={isLight} />}>
      <div className={`w-full h-full cursor-move ${isLight ? 'bg-[#EAE2D6]' : 'bg-[#c8d0d5]'}`}>
        <Canvas shadows camera={{ position: cameraPosition, fov: 50 }}>
          <Suspense fallback={<LoadingSpinner isLight={isLight} />}>
            <Stage environment="city" intensity={0.5}>
              <GlbModel url={glbUrl} rotation={modelRotation} />
            </Stage>
          </Suspense>
          <OrbitControls makeDefault />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
