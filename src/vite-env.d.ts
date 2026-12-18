/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_USE_MOCK: string;
  readonly VITE_DEV_PORT: string;
  readonly VITE_DEFAULT_THEME: 'light' | 'dark';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
