import React, { useEffect, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Center, Html } from '@react-three/drei';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { useLoader } from '@react-three/fiber';

function getPartColor(url: string) {
  const name = url.toLowerCase();
  if (name.includes('coil')) return '#B87333'; // Copper
  if (name.includes('base')) return '#C5A059'; // Gold/Brass
  if (name.includes('planet') || name.includes('sun') || name.includes('gear')) return '#8C92AC'; // Bluish steel for gears
  if (name.includes('ring')) return '#151515'; // Black outer ring
  if (name.includes('casing') || name.includes('cover')) return '#5A5A5A'; // Medium grey casing
  if (name.includes('61815') || name.includes('bearing') || name.includes('shaft')) return '#B0B5B9'; // Silver for bearings/shafts
  if (name.includes('rotor') || name.includes('outrunner') || name.includes('stator')) return '#333333'; // Dark grey internals
  return '#7A7A7A'; // Default grey
}

function ModelPart({ url, idx }: { url: string, idx: number }) {
  const geom = useLoader(STLLoader, url);
  const color = getPartColor(url);
  return (
    <mesh geometry={geom}>
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} />
    </mesh>
  );
}

export default function StlViewer({ 
  folder,
  cameraPosition = [0, 0, 150],
  modelRotation = [0, 0, 0]
}: { 
  folder: string,
  cameraPosition?: [number, number, number],
  modelRotation?: [number, number, number]
}) {
  const [files, setFiles] = useState<string[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/assets/models/${folder}/files.json`)
      .then(res => res.json())
      .then(data => {
        setFiles(data);
      })
      .catch(err => {
        console.error(err);
        setError(true);
      });
  }, []);

  if (error) return <div className="w-full h-full flex items-center justify-center text-xs text-red-400">Failed to load models.</div>;
  if (files.length === 0) return <div className="w-full h-full flex items-center justify-center text-xs text-blue-400">Initializing Viewer...</div>;

  return (
    <div className="w-full h-full cursor-move bg-[#c8d0d5]">
      <Canvas shadows camera={{ position: cameraPosition, fov: 50 }}>
        <Suspense fallback={<Html center><div className="text-xs text-blue-400 whitespace-nowrap bg-black/80 px-3 py-1.5 rounded border border-[#333]">Loading Assembly...</div></Html>}>
          <Stage environment="city" intensity={0.5}>
            <Center rotation={modelRotation}>
              {files.map((file, idx) => (
                <ModelPart key={idx} url={`/assets/models/${folder}/${file}`} idx={idx} />
              ))}
            </Center>
          </Stage>
        </Suspense>
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}
