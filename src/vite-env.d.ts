/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ONPE_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
