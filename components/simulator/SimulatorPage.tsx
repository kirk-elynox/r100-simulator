'use client';

import { useEffect, useState, useCallback } from 'react';
import ChatGPTRoot    from './chatgpt/ChatGPTRoot';
import SlidesRoot     from './slides/SlidesRoot';
import GoogleDocsRoot from './google-docs/GoogleDocsRoot';
import ControlsBar    from './ControlsBar';
import type { AnyScene, ChromeId, WfId } from '@/lib/types';

interface Props {
  chrome: ChromeId;
  wf: WfId;
  initialScene: number;
}

// Progressive-reveal filter: blocks with appearsAt > activeState are hidden.
// Scenes without states[] pass through unchanged (backwards-compat).
function filterBlocksByState(scene: AnyScene, activeState: number): AnyScene {
  const s = scene as AnyScene & { blocks?: Array<{ appearsAt?: number }>; states?: unknown[] };
  if (!Array.isArray(s.blocks) || !Array.isArray(s.states) || s.states.length === 0) return scene;
  const visible = s.blocks.filter((b) => typeof b?.appearsAt !== 'number' || b.appearsAt <= activeState);
  if (visible.length === s.blocks.length) return scene;
  return { ...scene, blocks: visible } as AnyScene;
}

function SceneView({ chrome, scene }: { chrome: ChromeId; scene: AnyScene }) {
  if (chrome === 'chatgpt')      return <ChatGPTRoot    scene={scene as Parameters<typeof ChatGPTRoot>[0]['scene']} />;
  if (chrome === 'slides')       return <SlidesRoot     scene={scene as Parameters<typeof SlidesRoot>[0]['scene']} />;
  if (chrome === 'google-docs')  return <GoogleDocsRoot scene={scene as Parameters<typeof GoogleDocsRoot>[0]['scene']} />;
  return <div className="flex h-screen items-center justify-center">Unknown chrome: {chrome}</div>;
}

export default function SimulatorPage({ chrome, wf, initialScene }: Props) {
  const [scenes, setScenes]           = useState<AnyScene[]>([]);
  const [activeIndex, setActiveIndex] = useState(initialScene);
  const [activeState, setActiveState] = useState(0);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState<string | null>(null);

  // Load scene data on chrome/wf change
  useEffect(() => {
    setLoading(true);
    setError(null);
    setActiveIndex(initialScene);
    setActiveState(0);
    fetch(`/data/${wf}/${chrome}-scenes.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`Failed to load scene data (${r.status})`);
        return r.json() as Promise<AnyScene[]>;
      })
      .then((data) => { setScenes(data); setLoading(false); })
      .catch((e: Error) => { setError(e.message); setLoading(false); });
  }, [chrome, wf, initialScene]);

  const goTo = useCallback((i: number) => {
    setActiveIndex(Math.max(0, Math.min(i, scenes.length - 1)));
    setActiveState(0); // reset progressive reveal on scene change
  }, [scenes.length]);

  if (loading) return (
    <div className="flex h-screen items-center justify-center text-[var(--ink)] bg-[var(--paper)]">
      Loading…
    </div>
  );

  if (error) return (
    <div className="flex h-screen items-center justify-center text-red-600">
      {error}
    </div>
  );

  if (!scenes.length) return (
    <div className="flex h-screen items-center justify-center text-[var(--ink)]">
      No scenes found.
    </div>
  );

  const rawScene = scenes[activeIndex];
  const scene    = filterBlocksByState(rawScene, activeState);

  return (
    <div className="r100-sim-root" data-chrome={chrome} data-wf={wf} data-active-state={activeState}>
      <SceneView chrome={chrome} scene={scene} />
      <ControlsBar
        scenes={scenes}
        activeIndex={activeIndex}
        onNavigate={goTo}
      />
    </div>
  );
}
