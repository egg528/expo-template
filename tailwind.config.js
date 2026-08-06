const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // --- shadcn 시맨틱 (RNR 컴포넌트용) — global.css 변수 매핑 ---
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },

        // --- 산다 named 토큰 (hex 직접; src/lib/theme.ts 와 값 동기화) ---
        surface: '#FFFFFF',
        sunken: '#F3F4F6',
        ink: { DEFAULT: '#111827', 2: '#4B5563', 3: '#6B7280', 4: '#9CA3AF' },
        line: '#EDF0F3', // 행 구분 헤어라인
        brand: { DEFAULT: '#0DAAE8', press: '#0B82B8', soft: '#EBF7FF' }, // 스카이블루(CTA/그래픽)
        up: '#0B82B8', // 증가 텍스트(AA)
        down: { DEFAULT: '#FB1C7D', soft: '#FFECF4', text: '#D11E6E' }, // 감소(핑크); text=흰배경 AA
        milestone: { DEFAULT: '#946A00', soft: '#FFF3D0' }, // 하이라이트(앰버)
        chev: '#8A94A3', // 행 chevron
      },
      borderWidth: { hairline: hairlineWidth() },
      borderRadius: {
        xl: 'calc(var(--radius) + 4px)',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        card: '18px', // 섹션 카드
        field: '13px', // 버튼·입력
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
