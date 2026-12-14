// ── Paleta oficial Poc Chuc ──────────────────────────────────────────────
// Capa 1: PRIMITIVOS. Colores de marca con nombre propio, tomados de los
// logos vectorizados (public/brand/). Úsalos directamente solo para casos
// puntuales de marca; para UI general preferir los semánticos de abajo.
const primitives = {
  'pocchuc-blue': '#1A2238',       // navy principal (fondos, texto sobre cream)
  'pocchuc-cream': '#ECDFC6',      // cream principal (fondo del isotipo-cream)
  'pocchuc-cream-dark': '#DBD6C1', // cream oscurecido (hovers/bordes)
  'pocchuc-orange': '#FF6216',     // naranja acento (sol del isotipo, CTAs)
  // Derivados TBD — pendientes de aprobación (NO exponer todavía):
  // 'pocchuc-orange-dark': '#C84B31',
  // 'pocchuc-blue-light':  '#2B3451',
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Capa 1 — primitivos expuestos por nombre (pocchuc-*)
        ...primitives,

        // Capa 2 — SEMÁNTICOS. Mismos nombres de siempre (surface/ink/accent/
        // divider) para no romper componentes; solo cambian los valores que
        // resuelven, ahora apuntando a los primitivos de marca.
        // Surfaces
        'surface-base-light': primitives['pocchuc-cream'],
        'surface-base-dark': primitives['pocchuc-blue'],
        'surface-elevated-light': primitives['pocchuc-cream-dark'],
        // Interino: navy "elevado" derivado SOLO de los colores aprobados.
        // TODO: reemplazar por pocchuc-blue-light (#2B3451) cuando se apruebe.
        'surface-elevated-dark': 'color-mix(in srgb, #1A2238 92%, #ECDFC6)',
        // Ink
        'ink-primary-light': primitives['pocchuc-blue'],
        'ink-primary-dark': primitives['pocchuc-cream'],
        'ink-muted-light': 'rgba(26, 34, 56, 0.7)',   // pocchuc-blue @ 70%
        'ink-muted-dark': 'rgba(236, 223, 198, 0.7)', // pocchuc-cream @ 70%
        // Accents
        'accent-primary': primitives['pocchuc-orange'],
        // Interino: naranja oscurecido hacia el navy (ambos aprobados).
        // TODO: reemplazar por pocchuc-orange-dark (#C84B31) cuando se apruebe.
        'accent-primary-hover': 'color-mix(in srgb, #FF6216 85%, #1A2238)',
        // Status (fuera de la marca Poc Chuc; se conservan)
        'status-success': '#2F5D3A',
        'status-warning': '#C97B1F',
        'status-error': '#B23A2E',
        // Dividers
        'divider-light': primitives['pocchuc-cream-dark'],
        // Interino: navy aclarado hacia cream (ambos aprobados).
        // TODO: reemplazar por pocchuc-blue-light (#2B3451) cuando se apruebe.
        'divider-dark': 'color-mix(in srgb, #1A2238 86%, #ECDFC6)',
      },
      fontFamily: {
        // Body, UI, nav
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
        // Headlines, hero, wordmark (serif de marca)
        display: ['Fraunces', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      fontSize: {
        'display-xl': ['72px', { lineHeight: '80px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg': ['56px', { lineHeight: '64px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['44px', { lineHeight: '52px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'h1': ['36px', { lineHeight: '44px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'h2': ['28px', { lineHeight: '36px', letterSpacing: '-0.005em', fontWeight: '600' }],
        'h3': ['22px', { lineHeight: '30px', fontWeight: '600' }],
        'h4': ['18px', { lineHeight: '26px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'button': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '600' }],
        'caption': ['12px', { lineHeight: '16px', letterSpacing: '0.08em', fontWeight: '500' }],
        'overline': ['11px', { lineHeight: '16px', letterSpacing: '0.1em', fontWeight: '600' }],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '20px',
        '2xl': '32px',
      },
      spacing: {
        '1.5': '12px',
        '2.5': '40px',
        '7': '40px',
        '9': '64px',
        '11': '96px',
        '12': '128px',
      },
    },
  },
  plugins: [],
};
