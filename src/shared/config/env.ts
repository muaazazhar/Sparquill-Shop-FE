export const env = {
  appName: 'Sparquill Shop',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
  useMock: String(import.meta.env.VITE_USE_MOCK).toLowerCase() !== 'false',
  defaultTheme: (import.meta.env.VITE_DEFAULT_THEME as 'light' | 'dark') || 'light',
  supportEmail: 'admin@sparquill.com',
} as const;
