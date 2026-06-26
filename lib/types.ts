// ─── Scene shape types ────────────────────────────────────────────────────────

export type ChromeId = 'chatgpt' | 'slides' | 'google-docs';
export type WfId = 'wf0' | 'wf1' | 'wf2' | 'wf3' | 'wf4' | 'wf5';

// ChatGPT chrome
export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}
export interface ChatScene {
  id: string;
  layout: 'chat';
  workflow?: string;
  label?: string;
  turns: ChatTurn[];
  recentChats?: string[];
  activeChat?: string;
  showSidebar?: boolean;
}

export interface GptEditorScene {
  id: string;
  layout: 'gpt-editor' | 'gpt-editor-split';
  workflow?: string;
  label?: string;
  name?: string;
  description?: string;
  instructions?: string;
  starter?: string;
  activeTab?: 'create' | 'configure';
  headerText?: string;
  imageGenerated?: boolean;
  isPublished?: boolean;
  conversationStarters?: string[];
  knowledgeFiles?: Array<{ name: string; color?: string }>;
  capabilities?: {
    webBrowsing?: boolean;
    dalleImageGen?: boolean;
    codeInterpreter?: boolean;
    fileRetrieval?: boolean;
  };
  highlightParts?: number[];
  testChatIndices?: number[];
  showSidebar?: boolean;
}

export type ChatGPTScene = ChatScene | GptEditorScene;

// Slides chrome
export interface TitleScene {
  id: string;
  layout: 'title';
  workflow?: string;
  label?: string;
  title?: string;
  subtitle?: string;
  body?: { label?: string; moduleLabel?: string };
}
export interface PersonaScene {
  id: string;
  layout: 'persona';
  workflow?: string;
  label?: string;
  name?: string;
  role?: string;
  fields?: Array<{ label: string; value: string }>;
  footer?: string;
}
export interface BrandedGraphicScene {
  id: string;
  layout: 'branded-graphic';
  workflow?: string;
  label?: string;
  title?: string;
  items?: Array<unknown>;
  body?: Record<string, unknown>;
}
export interface MarkerGuideScene {
  id: string;
  layout: 'marker-guide';
  workflow?: string;
  label?: string;
  title?: string;
  markers?: Array<{ icon?: string; title?: string; desc?: string; label?: string; detail?: string }>;
}
export interface ClosingScene {
  id: string;
  layout: 'closing';
  workflow?: string;
  label?: string;
  title?: string;
  subtitle?: string;
  body?: Record<string, unknown>;
}
export interface ConceptOverlayScene {
  id: string;
  layout: 'concept-overlay';
  workflow?: string;
  label?: string;
  title?: string;
  subtitle?: string;
  kicker?: string;
}

export type SlideScene =
  | TitleScene
  | PersonaScene
  | BrandedGraphicScene
  | MarkerGuideScene
  | ClosingScene
  | ConceptOverlayScene;

// Google Docs chrome
export interface WorkbookBlock {
  type: string;
  heading?: string;
  headingLevel?: number;
  text?: unknown;         // string in most block types
  title?: string;
  body?: unknown;
  variant?: string;
  label?: string;
  emoji?: unknown;
  kind?: string;          // marker blocks
  info?: unknown;         // prompt-box blocks
  content?: unknown;      // next blocks
  documents?: unknown;    // deliverables blocks
  cards?: unknown;        // card-grid blocks
  columns?: unknown;      // card-grid column count
  items?: Array<{ label?: string; text?: string }>;
  appearsAt?: number;
  [key: string]: unknown;
}
export interface DocScene {
  id: string;
  layout?: 'doc';
  workflow?: string;
  label?: string;
  header: {
    title: string;
    breadcrumb?: string;
    badge?: { text: string; color: 'purple' | 'teal' };
  };
  blocks: WorkbookBlock[];
  states?: number[];
}

export type AnyScene = ChatGPTScene | SlideScene | DocScene;
