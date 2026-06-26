'use client';
import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { AnyScene } from '@/lib/types';

interface Props {
  scenes: AnyScene[];
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export default function ControlsBar({ scenes, activeIndex, onNavigate }: Props) {
  const [hidden, setHidden] = useState(false);

  const goto = useCallback(
    (i: number) => onNavigate(Math.max(0, Math.min(i, scenes.length - 1))),
    [onNavigate, scenes.length]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 's' || e.key === 'S') { e.preventDefault(); setHidden((p) => !p); }
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); goto(activeIndex + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goto(activeIndex - 1); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeIndex, goto]);

  const workflows = Array.from(
    new Set(scenes.map((s) => s.workflow).filter(Boolean) as string[])
  );
  const activeScene = scenes[activeIndex] as AnyScene & { workflow?: string };

  if (hidden) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9999] flex items-center gap-3 border-t border-neutral-700 bg-neutral-900/95 px-6 py-2 text-xs text-neutral-200 backdrop-blur">
      {workflows.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="font-semibold text-neutral-400">Workflow</span>
          <Select
            value={activeScene?.workflow ?? ''}
            onValueChange={(wf) => {
              const i = scenes.findIndex((s) => s.workflow === wf);
              if (i >= 0) goto(i);
            }}
          >
            <SelectTrigger className="h-7 w-36 border-neutral-600 bg-neutral-800 text-xs text-neutral-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-neutral-800 text-neutral-200">
              {workflows.map((wf) => (
                <SelectItem key={wf} value={wf}>{wf}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="flex items-center gap-2">
        <span className="font-semibold text-neutral-400">Scene</span>
        <Select
          value={String(activeIndex)}
          onValueChange={(v) => goto(Number(v))}
        >
          <SelectTrigger className="h-7 w-64 border-neutral-600 bg-neutral-800 text-xs text-neutral-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-72 bg-neutral-800 text-neutral-200">
            {scenes.map((s, i) => (
              <SelectItem key={s.id ?? i} value={String(i)}>
                {s.label ?? s.id ?? `Scene ${i + 1}`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="ghost"
        size="sm"
        className="h-7 px-2 text-neutral-300 hover:bg-neutral-700 hover:text-white"
        onClick={() => goto(activeIndex - 1)}
        disabled={activeIndex === 0}
      >
        <ChevronLeft className="h-4 w-4" /> Prev
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-7 px-2 text-neutral-300 hover:bg-neutral-700 hover:text-white"
        onClick={() => goto(activeIndex + 1)}
        disabled={activeIndex === scenes.length - 1}
      >
        Next <ChevronRight className="h-4 w-4" />
      </Button>

      <span className="ml-auto font-semibold text-neutral-300">
        {activeIndex + 1} / {scenes.length}
      </span>
      <span className="text-neutral-500">Press S to hide | ← → to navigate</span>
    </div>
  );
}
