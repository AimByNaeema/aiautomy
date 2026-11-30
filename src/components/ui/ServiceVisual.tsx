import React from 'react';
import type { ServiceVisualKind } from '../../data/services';

/**
 * A distinct, lightweight (pure SVG/CSS) visual identity for each service.
 * Animations are subtle, pause for reduced-motion users, and intensify on
 * hover via the parent `.group`.
 */
const O = '#ff6b1f';
const O2 = '#ff8a4c';
const B = '#3d7bff';
const I = '#f3eee4';
const LINE = 'rgba(243,238,228,0.14)';
const PANEL = 'rgba(243,238,228,0.05)';

const Frame: React.FC<{ children: React.ReactNode; label: string }> = ({ children, label }) => (
  <svg viewBox="0 0 320 200" role="img" aria-label={label} className="w-full h-full">
    <defs>
      <radialGradient id="sv-glow" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor={O} stopOpacity="0.18" />
        <stop offset="100%" stopColor={O} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sv-glow-b" cx="70%" cy="30%" r="60%">
        <stop offset="0%" stopColor={B} stopOpacity="0.2" />
        <stop offset="100%" stopColor={B} stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sv-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2a3246" />
        <stop offset="50%" stopColor="#151b28" />
        <stop offset="100%" stopColor="#0b0f18" />
      </linearGradient>
    </defs>
    <rect width="320" height="200" fill="url(#sv-glow)" />
    <rect width="320" height="200" fill="url(#sv-glow-b)" />
    {children}
  </svg>
);

const visuals: Record<ServiceVisualKind, (label: string) => React.ReactElement> = {
  web: (label) => (
    <Frame label={label}>
      <g className="transition-transform duration-700 group-hover:-translate-y-1">
        <rect x="40" y="34" width="190" height="124" rx="10" fill="url(#sv-metal)" stroke={LINE} />
        <circle cx="52" cy="46" r="3" fill={O} />
        <circle cx="62" cy="46" r="3" fill={LINE} />
        <circle cx="72" cy="46" r="3" fill={LINE} />
        <rect x="54" y="62" width="92" height="10" rx="3" fill={I} opacity="0.85" />
        <rect x="54" y="78" width="66" height="6" rx="3" fill={I} opacity="0.3" />
        <rect x="54" y="94" width="44" height="14" rx="7" fill={O} />
        <circle cx="186" cy="100" r="30" fill="none" stroke={O2} strokeOpacity="0.55" />
        <circle cx="186" cy="100" r="18" fill={O} opacity="0.18" />
        <rect x="54" y="122" width="160" height="22" rx="5" fill={PANEL} stroke={LINE} />
      </g>
      <g className="animate-float">
        <rect x="216" y="70" width="64" height="112" rx="12" fill="#0d1220" stroke={LINE} />
        <rect x="226" y="88" width="44" height="8" rx="3" fill={I} opacity="0.8" />
        <rect x="226" y="102" width="30" height="5" rx="2" fill={I} opacity="0.3" />
        <rect x="226" y="140" width="44" height="12" rx="6" fill={O} />
        <circle cx="248" cy="122" r="9" fill={B} opacity="0.35" />
      </g>
    </Frame>
  ),
  agents: (label) => (
    <Frame label={label}>
      <g>
        <circle cx="160" cy="100" r="26" fill="url(#sv-metal)" stroke={O} strokeOpacity="0.6" />
        <circle cx="160" cy="100" r="26" fill="none" stroke={O} strokeOpacity="0.5" className="animate-pulse-ring" style={{ transformOrigin: '160px 100px' }} />
        <circle cx="160" cy="100" r="8" fill={O} />
        {[
          [70, 50, 'Support'],
          [250, 50, 'Sales'],
          [70, 150, 'Research'],
          [250, 150, 'Ops'],
        ].map(([x, y, t]) => (
          <g key={t as string}>
            <line x1="160" y1="100" x2={x as number} y2={y as number} stroke={O2} strokeOpacity="0.45" className="animate-dash" />
            <rect x={(x as number) - 34} y={(y as number) - 13} width="68" height="26" rx="13" fill="#0e1424" stroke={LINE} />
            <circle cx={(x as number) - 21} cy={y as number} r="4" fill={B} />
            <text x={(x as number) - 12} y={(y as number) + 4} fill={I} fontSize="10" fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace">
              {t}
            </text>
          </g>
        ))}
      </g>
    </Frame>
  ),
  automation: (label) => (
    <Frame label={label}>
      <path d="M50 100 C 100 100, 100 50, 150 50 S 200 100, 270 100" fill="none" stroke={O} strokeOpacity="0.55" strokeWidth="1.5" className="animate-dash" />
      <path d="M50 100 C 100 100, 100 150, 150 150 S 200 100, 270 100" fill="none" stroke={B} strokeOpacity="0.5" strokeWidth="1.5" className="animate-dash" />
      {[
        [50, 100, 'IN'],
        [150, 50, 'AI'],
        [150, 150, 'CRM'],
        [270, 100, 'OUT'],
      ].map(([x, y, t]) => (
        <g key={t as string} className="transition-transform duration-500 group-hover:scale-105" style={{ transformOrigin: `${x}px ${y}px` }}>
          <rect x={(x as number) - 22} y={(y as number) - 18} width="44" height="36" rx="10" fill="url(#sv-metal)" stroke={t === 'AI' ? O : LINE} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" fill={t === 'AI' ? O2 : I} fontSize="10" fontWeight="600" fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace">
            {t}
          </text>
        </g>
      ))}
    </Frame>
  ),
  marketing: (label) => (
    <Frame label={label}>
      <g>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={60 + i * 22} y={40 + i * 14} width="140" height="100" rx="12" fill={i === 2 ? 'url(#sv-metal)' : PANEL} stroke={LINE} className="transition-transform duration-700 group-hover:-translate-y-1" />
        ))}
        <rect x="120" y="98" width="70" height="8" rx="3" fill={I} opacity="0.8" />
        <rect x="120" y="112" width="50" height="5" rx="2" fill={I} opacity="0.3" />
        <path d="M120 156 L150 140 L172 148 L210 120" fill="none" stroke={O} strokeWidth="2" />
        <circle cx="210" cy="120" r="4" fill={O} />
        <circle cx="250" cy="70" r="20" fill="none" stroke={B} strokeOpacity="0.5" />
        <circle cx="250" cy="70" r="6" fill={B} opacity="0.6" />
      </g>
    </Frame>
  ),
  video: (label) => (
    <Frame label={label}>
      <rect x="54" y="34" width="212" height="112" rx="12" fill="url(#sv-metal)" stroke={LINE} />
      <circle cx="160" cy="90" r="20" fill={O} opacity="0.9" />
      <path d="M154 80 L170 90 L154 100 Z" fill="#0b0d12" />
      <rect x="54" y="158" width="212" height="6" rx="3" fill={PANEL} />
      <rect x="54" y="158" width="92" height="6" rx="3" fill={O} className="transition-all duration-700 group-hover:w-[150px]" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={58 + i * 35} y="172" width="30" height="16" rx="3" fill={i === 2 ? O : PANEL} opacity={i === 2 ? 0.5 : 1} stroke={LINE} />
      ))}
    </Frame>
  ),
  seo: (label) => (
    <Frame label={label}>
      <rect x="50" y="36" width="220" height="26" rx="13" fill="url(#sv-metal)" stroke={LINE} />
      <circle cx="68" cy="49" r="6" fill="none" stroke={O} strokeWidth="2" />
      <rect x="84" y="46" width="110" height="6" rx="3" fill={I} opacity="0.5" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="transition-transform duration-500 group-hover:translate-x-1">
          <rect x="50" y={76 + i * 36} width="220" height="28" rx="8" fill={i === 0 ? 'rgba(255,107,31,0.08)' : PANEL} stroke={i === 0 ? O : LINE} strokeOpacity={i === 0 ? 0.6 : 1} />
          <rect x="62" y={84 + i * 36} width={i === 0 ? 120 : 96} height="5" rx="2" fill={i === 0 ? O2 : I} opacity={i === 0 ? 0.9 : 0.4} />
          <rect x="62" y={93 + i * 36} width="150" height="4" rx="2" fill={I} opacity="0.2" />
        </g>
      ))}
    </Frame>
  ),
  leads: (label) => (
    <Frame label={label}>
      <path d="M70 40 H250 L210 90 H110 Z" fill="rgba(243,238,228,0.06)" stroke={LINE} />
      <path d="M110 96 H210 L190 130 H130 Z" fill="rgba(61,123,255,0.12)" stroke={LINE} />
      <path d="M130 136 H190 L176 164 H144 Z" fill="rgba(255,107,31,0.28)" stroke={O} strokeOpacity="0.6" />
      {[90, 130, 170, 210, 230].map((x, i) => (
        <circle key={x} cx={x} cy={30} r="3" fill={i % 2 ? B : I} opacity="0.7" className="animate-float" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <circle cx="160" cy="180" r="6" fill={O} />
    </Frame>
  ),
  ecommerce: (label) => (
    <Frame label={label}>
      {[0, 1, 2].map((i) => (
        <g key={i} className="transition-transform duration-500 group-hover:-translate-y-1" style={{ transitionDelay: `${i * 60}ms` }}>
          <rect x={54 + i * 74} y="40" width="62" height="86" rx="10" fill="url(#sv-metal)" stroke={i === 1 ? O : LINE} strokeOpacity={i === 1 ? 0.6 : 1} />
          <rect x={62 + i * 74} y="48" width="46" height="38" rx="6" fill={i === 1 ? 'rgba(255,107,31,0.25)' : PANEL} />
          <rect x={62 + i * 74} y="94" width="36" height="5" rx="2" fill={I} opacity="0.7" />
          <rect x={62 + i * 74} y="104" width="22" height="5" rx="2" fill={O2} opacity="0.8" />
        </g>
      ))}
      <rect x="54" y="142" width="210" height="34" rx="10" fill={PANEL} stroke={LINE} />
      <path d="M66 166 L96 156 L126 162 L156 150 L186 152 L216 142 L250 146" fill="none" stroke={B} strokeWidth="1.5" />
    </Frame>
  ),
  data: (label) => (
    <Frame label={label}>
      <rect x="44" y="30" width="232" height="140" rx="12" fill="url(#sv-metal)" stroke={LINE} />
      {[38, 62, 48, 80, 66, 96, 88].map((h, i) => (
        <rect key={i} x={64 + i * 26} y={150 - h} width="14" height={h} rx="3" fill={i === 5 ? O : 'rgba(243,238,228,0.18)'} className="transition-all duration-500" />
      ))}
      <path d="M64 100 L90 92 L116 98 L142 76 L168 82 L194 58 L220 64" fill="none" stroke={B} strokeWidth="1.5" />
      <rect x="200" y="40" width="64" height="22" rx="6" fill="rgba(255,107,31,0.12)" stroke={O} strokeOpacity="0.5" />
      <text x="232" y="55" textAnchor="middle" fill={O2} fontSize="10" fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace">KPI</text>
    </Frame>
  ),
  engineering: (label) => (
    <Frame label={label}>
      <rect x="44" y="34" width="150" height="132" rx="12" fill="url(#sv-metal)" stroke={LINE} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={58 + (i % 3) * 8} y={50 + i * 15} width={[70, 90, 50, 100, 64, 84, 40][i]} height="5" rx="2" fill={i === 3 ? O : I} opacity={i === 3 ? 0.85 : 0.25} />
      ))}
      <g className="animate-float">
        <path d="M232 60 L262 77 L262 111 L232 128 L202 111 L202 77 Z" fill="rgba(255,107,31,0.12)" stroke={O} strokeOpacity="0.7" />
        <path d="M232 60 L232 94 M202 77 L232 94 L262 77" stroke={O2} strokeOpacity="0.6" fill="none" />
      </g>
      <circle cx="232" cy="150" r="10" fill="none" stroke={B} strokeOpacity="0.6" />
    </Frame>
  ),
};

export const ServiceVisual: React.FC<{ kind: ServiceVisualKind; label: string; className?: string }> = ({ kind, label, className = '' }) => (
  <div className={className}>{visuals[kind](label)}</div>
);
