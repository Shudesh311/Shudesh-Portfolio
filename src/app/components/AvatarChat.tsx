'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { VRM, VRMUtils, VRMLoaderPlugin } from '@pixiv/three-vrm';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

type VisemeStamp = { start: number; end: number; viseme: string; weight?: number };

/* ---------- viseme helpers ---------- */
const DEFAULT_VISEME_TO_BLEND: Record<string, string[]> = {
  OPEN: ['mouth_A', 'a_open'],
  M: ['mouth_M'],
  FV: ['mouth_FV'],
  L: ['mouth_L'],
  TH: ['mouth_TH'],
  UW: ['mouth_U'],
  REST: ['mouth_rest'],
};

function applyBlendShape(vrm: VRM, blendKeys: string[], weight: number) {
  try {
    const proxy = (vrm as any).blendShapeProxy;
    if (proxy) {
      for (const k of blendKeys) proxy.setValue(k, Math.max(0, Math.min(1, weight)));
      proxy.applyValues();
      return;
    }
  } catch {}

  vrm.scene.traverse((obj: any) => {
    if (obj.morphTargetDictionary && obj.morphTargetInfluences) {
      for (const k of blendKeys) {
        const idx = obj.morphTargetDictionary[k];
        if (typeof idx === 'number') {
          obj.morphTargetInfluences[idx] = weight;
        }
      }
    }
  });
}

function charToViseme(ch: string) {
  if ('aeiou'.includes(ch)) return 'OPEN';
  if ('pbmv'.includes(ch)) return 'M';
  if ('fv'.includes(ch)) return 'FV';
  if ('ls'.includes(ch)) return 'L';
  if ('th'.includes(ch)) return 'TH';
  if ('wq'.includes(ch)) return 'UW';
  return 'REST';
}

function estimateVisemesFromText(text: string, avgMsPerWord = 180) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [] as VisemeStamp[];
  let offset = 0;
  const stamps: VisemeStamp[] = [];

  for (const w of words) {
    const wordMs = avgMsPerWord;
    const charMs = wordMs / Math.max(1, w.length);
    for (let i = 0; i < w.length; i++) {
      const ch = w[i].toLowerCase();
      const vis = charToViseme(ch);
      const start = offset + i * charMs;
      const end = start + charMs;
      stamps.push({ start: start / 1000, end: end / 1000, viseme: vis, weight: 1 });
    }
    offset += wordMs;
    offset += avgMsPerWord * 0.08;
  }
  return stamps;
}

/* ---------- Avatar scene ---------- */
function AvatarScene({
  modelUrl,
  vrmRef,
  visemesRef,
  speechStartRef,
}: {
  modelUrl: string;
  vrmRef: React.MutableRefObject<VRM | null>;
  visemesRef: React.MutableRefObject<VisemeStamp[] | null>;
  speechStartRef: React.MutableRefObject<number | null>;
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const lastBlinkRef = useRef<number>(performance.now());

  useEffect(() => {
    if (!modelUrl) return;
    let mounted = true;

    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    loader.load(
      modelUrl,
      (gltf) => {
        const vrm = gltf.userData.vrm as VRM;
        VRMUtils.rotateVRM0(vrm); // fix VRM0 models
        vrm.scene.scale.set(1, 1, 1);

        if (!mounted) return;
        vrmRef.current = vrm;
        if (groupRef.current) groupRef.current.add(vrm.scene);
      },
      (progress) => {
        console.log(`Loading VRM: ${((progress.loaded / (progress.total || 1)) * 100).toFixed(2)}%`);
      },
      (error) => {
        console.error('VRM load error', error);
      }
    );

    return () => {
      mounted = false;
      if (groupRef.current) {
        groupRef.current.clear();
      }
      vrmRef.current = null;
    };
  }, [modelUrl, vrmRef]);

  useFrame(() => {
    const vrm = vrmRef.current;
    if (!vrm) return;

    // blinking
    const now = performance.now();
    if (now - lastBlinkRef.current > 3000 + Math.random() * 3000) {
      applyBlendShape(vrm, ['blink'], 1);
      setTimeout(() => applyBlendShape(vrm, ['blink'], 0), 120);
      lastBlinkRef.current = now;
    }

    // visemes
    const visemes = visemesRef.current;
    if (visemes && speechStartRef.current) {
      const t = performance.now() / 1000 - speechStartRef.current;

      for (const arr of Object.values(DEFAULT_VISEME_TO_BLEND)) {
        applyBlendShape(vrm, arr, 0);
      }

      for (const v of visemes) {
        if (t >= v.start && t <= v.end) {
          const blendKeys = DEFAULT_VISEME_TO_BLEND[v.viseme] ?? DEFAULT_VISEME_TO_BLEND.REST;
          const dur = Math.max(0.001, v.end - v.start);
          const localT = (t - v.start) / dur;
          const weight = Math.sin(localT * Math.PI);
          applyBlendShape(vrm, blendKeys, weight * (v.weight ?? 1));
        }
      }
    }
  });

  return <group ref={groupRef} position={[0, -1.5, 0]} />;
}

/* ---------- Main Chat Component ---------- */
export default function AvatarChat({ modelUrl }: { modelUrl?: string }) {
  const vrmRef = useRef<VRM | null>(null);
  const visemesRef = useRef<VisemeStamp[] | null>(null);
  const speechStartRef = useRef<number | null>(null);

  const [model, setModel] = useState<string | undefined>(modelUrl || '');
  const [input, setInput] = useState('Hello! Tell me about yourself.');
  const [isSpeaking, setIsSpeaking] = useState(false);

  async function speakText(text: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Web Speech API not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.0;
    utter.pitch = 1.0;

    const stamps = estimateVisemesFromText(text, 180);
    visemesRef.current = stamps;

    utter.onstart = () => {
      speechStartRef.current = performance.now() / 1000;
      setIsSpeaking(true);
    };

    utter.onend = () => {
      speechStartRef.current = null;
      visemesRef.current = null;
      setIsSpeaking(false);
      if (vrmRef.current) {
        for (const arr of Object.values(DEFAULT_VISEME_TO_BLEND)) applyBlendShape(vrmRef.current, arr, 0);
      }
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }

  async function askServer(question: string) {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      const answer = data?.answer ?? 'Sorry, I have no answer right now.';
      await speakText(answer);
    } catch (e) {
      console.error(e);
      await speakText('Sorry, there was an error contacting the server.');
    }
  }

  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div style={{ width: 720, height: 600, background: '#111', borderRadius: 8, overflow: 'hidden' }}>
        <Canvas camera={{ position: [0, 1.4, 2.8] }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[2, 8, 2]} intensity={1} />
          <OrbitControls enablePan={false} enableZoom={true} />
          <React.Suspense fallback={null}>
            <AvatarScene
              modelUrl={model || ''}
              vrmRef={vrmRef}
              visemesRef={visemesRef}
              speechStartRef={speechStartRef}
            />
          </React.Suspense>
        </Canvas>
      </div>

      <div style={{ width: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div>
          <label>VRM model URL (public):</label>
          <input
            style={{ width: '100%' }}
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="https://.../avatar.vrm OR leave blank to load later"
          />
        </div>

        <div>
          <label>Ask the avatar:</label>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={6} style={{ width: '100%' }} />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => askServer(input)} disabled={isSpeaking}>
            {isSpeaking ? 'Speaking...' : 'Ask'}
          </button>
          <button onClick={() => speakText(input)} disabled={isSpeaking}>
            Speak locally
          </button>
        </div>
      </div>
    </div>
  );
}
