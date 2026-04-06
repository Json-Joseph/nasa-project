/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STRAPI_URL: string
  readonly VITE_STRAPI_TOKEN: string
  readonly VITE_NASA_API_KEY: string
  readonly VITE_OPENAI_API_URL: string
  readonly VITE_OPENAI_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
