import { redirect } from 'next/navigation';

// Default landing: ChatGPT simulator, workflow 1
export default function Home() {
  redirect('/simulator/chatgpt/wf1');
}
