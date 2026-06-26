import { notFound } from 'next/navigation';
import SimulatorPage from '@/components/simulator/SimulatorPage';
import type { ChromeId, WfId } from '@/lib/types';

const VALID_CHROMES: ChromeId[] = ['chatgpt', 'slides', 'google-docs'];
const VALID_WFS: WfId[] = ['wf0', 'wf1', 'wf2', 'wf3', 'wf4', 'wf5'];

interface Props {
  params: { chrome: string; wf: string };
  searchParams: { scene?: string };
}

export function generateStaticParams() {
  return VALID_CHROMES.flatMap((chrome) =>
    VALID_WFS.map((wf) => ({ chrome, wf }))
  );
}

export default function Page({ params, searchParams }: Props) {
  const chrome = params.chrome as ChromeId;
  const wf = params.wf as WfId;

  if (!VALID_CHROMES.includes(chrome) || !VALID_WFS.includes(wf)) {
    notFound();
  }

  const initialScene = searchParams.scene ? parseInt(searchParams.scene, 10) : 0;

  return <SimulatorPage chrome={chrome} wf={wf} initialScene={initialScene} />;
}
