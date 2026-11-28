/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TOPICS_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
