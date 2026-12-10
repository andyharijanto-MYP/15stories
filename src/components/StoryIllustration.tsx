import React, { useState } from 'react';
import { Story } from '../types/story';

interface StoryIllustrationProps {
  story: Story;
  className?: string;
  aspectClass?: string;
}

function renderCustomPlateSvg(key: string) {
  switch (key) {
    case 'boy-wolf':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bw-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="65%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bw-sky)" />
          <circle cx="315" cy="68" r="28" fill="#fef08a" opacity="0.85" />
          <path d="M0 190 Q100 140 210 185 T400 170 L400 300 L0 300 Z" fill="#86efac" opacity="0.55" />
          <path d="M0 215 Q140 165 270 210 T400 195 L400 300 L0 300 Z" fill="#4d7c0f" opacity="0.78" />
          <path d="M0 250 Q180 225 400 248 L400 300 L0 300 Z" fill="#365314" />
          {/* Stone wall & sheep flock */}
          <ellipse cx="110" cy="228" rx="14" ry="9" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
          <circle cx="96" cy="226" r="5" fill="#334155" />
          <ellipse cx="148" cy="236" rx="13" ry="8" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
          <circle cx="135" cy="234" r="4.5" fill="#334155" />
          <ellipse cx="178" cy="224" rx="11" ry="7" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
          <circle cx="167" cy="223" r="4" fill="#334155" />
          {/* Shepherd boy silhouette on crest */}
          <path d="M235 196 L243 168 L250 196 Z" fill="#1e293b" />
          <circle cx="243" cy="161" r="6" fill="#1e293b" />
          <line x1="255" y1="150" x2="253" y2="198" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
          {/* Wolf silhouette on distant ridge */}
          <path d="M312 182 L322 174 L334 173 L342 165 L346 173 L355 174 L348 182 L352 194 L344 194 L341 185 L326 186 L323 195 L315 195 Z" fill="#1e293b" opacity="0.88" />
          {/* Pine trees */}
          <polygon points="48,195 62,145 76,195" fill="#14532d" opacity="0.7" />
          <polygon points="32,205 46,162 60,205" fill="#166534" opacity="0.75" />
        </svg>
      );
    case 'lion-mouse':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#fed7aa" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#lm-bg)" />
          <circle cx="200" cy="145" r="105" fill="#fde68a" opacity="0.45" />
          {/* Tall savannah grass */}
          <path d="M20 300 Q35 220 28 175 M45 300 Q60 230 70 185 M340 300 Q330 225 348 170 M368 300 Q355 235 378 195" stroke="#ca8a04" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          {/* Rope net pattern */}
          <g stroke="#78350f" strokeWidth="2" opacity="0.55">
            <path d="M90 80 Q200 120 310 80" fill="none" />
            <path d="M85 125 Q200 165 315 125" fill="none" />
            <path d="M95 170 Q200 205 305 170" fill="none" />
            <path d="M135 65 Q120 150 140 220" fill="none" />
            <path d="M200 65 Q200 150 200 225" fill="none" />
            <path d="M265 65 Q280 150 260 220" fill="none" />
          </g>
          {/* Lion mane & head stylized engraving */}
          <circle cx="185" cy="145" r="56" fill="#b45309" />
          <circle cx="185" cy="145" r="40" fill="#f59e0b" />
          <circle cx="155" cy="116" r="11" fill="#d97706" />
          <circle cx="215" cy="116" r="11" fill="#d97706" />
          <circle cx="171" cy="138" r="3.5" fill="#1e293b" />
          <circle cx="199" cy="138" r="3.5" fill="#1e293b" />
          <polygon points="185,147 178,156 192,156" fill="#78350f" />
          {/* Little mouse */}
          <ellipse cx="290" cy="212" rx="22" ry="14" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
          <circle cx="272" cy="198" r="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          <circle cx="268" cy="210" r="2.5" fill="#0f172a" />
          <path d="M312 214 Q342 206 346 226" stroke="#475569" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'town-country-mouse':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="200" height="300" fill="#ecfccb" />
          <rect x="200" width="200" height="300" fill="#e2e8f0" />
          {/* Country side: hedgerow & berries */}
          <path d="M0 220 Q95 185 200 225 L200 300 L0 300 Z" fill="#65a30d" opacity="0.7" />
          <circle cx="65" cy="120" r="36" fill="#bef264" opacity="0.7" />
          <circle cx="95" cy="210" r="7" fill="#dc2626" />
          <circle cx="112" cy="218" r="6" fill="#dc2626" />
          <circle cx="80" cy="222" r="5" fill="#dc2626" />
          <ellipse cx="120" cy="245" rx="22" ry="13" fill="#78716c" />
          <circle cx="104" cy="233" r="7" fill="#a8a29e" />
          {/* City side: candlestick & cheese */}
          <rect x="255" y="95" width="8" height="125" fill="#b45309" />
          <rect x="243" y="218" width="32" height="10" rx="2" fill="#92400e" />
          <ellipse cx="259" cy="82" rx="6" ry="11" fill="#f59e0b" />
          <polygon points="285,228 345,228 345,195" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          <circle cx="322" cy="217" r="4" fill="#eab308" />
          <circle cx="335" cy="212" r="3" fill="#eab308" />
          <line x1="200" y1="20" x2="200" y2="280" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
        </svg>
      );
    case 'goldilocks-bears':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="gb-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#gb-bg)" />
          {/* Pine woodland silhouette */}
          <polygon points="45,220 75,115 105,220" fill="#166534" opacity="0.35" />
          <polygon points="300,220 335,105 370,220" fill="#166534" opacity="0.35" />
          {/* Table */}
          <rect x="55" y="218" width="290" height="18" rx="4" fill="#92400e" />
          <rect x="80" y="236" width="16" height="64" fill="#78350f" />
          <rect x="304" y="236" width="16" height="64" fill="#78350f" />
          {/* Three bowls of porridge */}
          <path d="M85 182 Q125 225 165 182 Z" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2" />
          <path d="M182 192 Q212 224 242 192 Z" fill="#047857" stroke="#064e3b" strokeWidth="2" />
          <path d="M262 198 Q284 222 306 198 Z" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          {/* Rising steam */}
          <path d="M115 170 Q108 152 118 136 M135 168 Q128 150 138 134" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.65" />
          <path d="M212 180 Q207 166 215 154" stroke="#64748b" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
    case 'happy-prince':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="hp-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#hp-night)" />
          <circle cx="84" cy="70" r="24" fill="#fef08a" opacity="0.9" />
          <circle cx="310" cy="48" r="2" fill="#fff" opacity="0.8" />
          <circle cx="150" cy="44" r="2" fill="#fff" opacity="0.7" />
          <circle cx="255" cy="86" r="1.5" fill="#fff" opacity="0.7" />
          {/* City rooftops */}
          <path d="M0 240 L0 205 L45 205 L45 180 L88 180 L88 220 L132 220 L132 195 L175 195 L175 235 L250 235 L250 188 L298 188 L298 215 L350 215 L350 190 L400 190 L400 300 L0 300 Z" fill="#1e293b" />
          {/* Golden column & Prince silhouette */}
          <rect x="184" y="165" width="32" height="135" fill="#475569" />
          <rect x="176" y="158" width="48" height="10" fill="#64748b" />
          <path d="M188 158 L192 98 L208 98 L212 158 Z" fill="#facc15" />
          <circle cx="200" cy="83" r="12" fill="#fde047" />
          {/* Crown */}
          <polygon points="190,73 194,63 200,70 206,63 210,73" fill="#eab308" />
          {/* Swallow silhouette */}
          <path d="M242 126 Q256 112 272 124 Q258 128 248 136 Q236 130 222 134 Z" fill="#e2e8f0" />
        </svg>
      );
    case 'gift-magi':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="gm-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#gm-bg)" />
          <rect x="28" y="24" width="344" height="252" rx="8" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Gold Pocket Watch */}
          <circle cx="145" cy="155" r="46" fill="#fef3c7" stroke="#b45309" strokeWidth="5" />
          <circle cx="145" cy="155" r="36" fill="#ffffff" stroke="#d97706" strokeWidth="1.5" />
          <rect x="139" y="96" width="12" height="12" rx="2" fill="#b45309" />
          <circle cx="145" cy="88" r="9" fill="none" stroke="#b45309" strokeWidth="3" />
          <line x1="145" y1="155" x2="145" y2="132" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="145" y1="155" x2="165" y2="162" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          {/* Tortoiseshell Comb */}
          <path d="M225 130 Q268 108 312 130 L312 152 L225 152 Z" fill="#92400e" />
          <g stroke="#78350f" strokeWidth="3" strokeLinecap="round">
            <line x1="234" y1="152" x2="234" y2="194" />
            <line x1="246" y1="152" x2="246" y2="196" />
            <line x1="258" y1="152" x2="258" y2="198" />
            <line x1="270" y1="152" x2="270" y2="198" />
            <line x1="282" y1="152" x2="282" y2="196" />
            <line x1="294" y1="152" x2="294" y2="194" />
            <line x1="306" y1="152" x2="306" y2="190" />
          </g>
          {/* Decorative Ribbon */}
          <path d="M120 232 Q200 205 280 232" stroke="#dc2626" strokeWidth="3" fill="none" opacity="0.7" />
        </svg>
      );
    case 'emperor-clothes':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#f8fafc" />
          <rect x="40" y="36" width="320" height="228" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
          {/* Wooden Loom Frame */}
          <rect x="92" y="70" width="216" height="165" fill="none" stroke="#78350f" strokeWidth="8" />
          <line x1="80" y1="70" x2="320" y2="70" stroke="#92400e" strokeWidth="10" strokeLinecap="round" />
          <line x1="80" y1="235" x2="320" y2="235" stroke="#92400e" strokeWidth="10" strokeLinecap="round" />
          {/* Invisible / dashed imaginary threads */}
          <g stroke="#93c5fd" strokeDasharray="5 5" strokeWidth="1.5">
            <line x1="125" y1="78" x2="125" y2="227" />
            <line x1="155" y1="78" x2="155" y2="227" />
            <line x1="185" y1="78" x2="185" y2="227" />
            <line x1="215" y1="78" x2="215" y2="227" />
            <line x1="245" y1="78" x2="245" y2="227" />
            <line x1="275" y1="78" x2="275" y2="227" />
          </g>
          {/* Crown floating cleanly in center */}
          <polygon points="164,168 172,130 188,150 200,124 212,150 228,130 236,168" fill="#facc15" stroke="#b45309" strokeWidth="2.5" />
          <rect x="164" y="168" width="72" height="12" rx="2" fill="#eab308" stroke="#b45309" strokeWidth="2" />
        </svg>
      );
    case 'robin-hood':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="rh-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dcfce7" />
              <stop offset="100%" stopColor="#bbf7d0" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#rh-bg)" />
          {/* Forest canopy */}
          <circle cx="80" cy="70" r="65" fill="#15803d" opacity="0.45" />
          <circle cx="325" cy="75" r="70" fill="#166534" opacity="0.45" />
          <circle cx="205" cy="48" r="55" fill="#22c55e" opacity="0.3" />
          {/* Rushing stream */}
          <path d="M130 300 Q170 210 155 150 L245 150 Q265 215 290 300 Z" fill="#38bdf8" opacity="0.7" />
          <path d="M175 260 Q195 240 190 215 M220 275 Q235 250 228 220" stroke="#e0f2fe" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Log bridge */}
          <rect x="65" y="168" width="270" height="18" rx="6" fill="#78350f" />
          <line x1="85" y1="175" x2="315" y2="175" stroke="#92400e" strokeWidth="2" />
          {/* Robin's feather hat & bow motif */}
          <path d="M148 102 Q185 88 215 104 L182 114 Z" fill="#14532d" />
          <path d="M196 98 Q216 74 232 68" stroke="#dc2626" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M248 80 Q276 112 248 144" stroke="#78350f" strokeWidth="3.5" fill="none" />
          <line x1="248" y1="80" x2="248" y2="144" stroke="#475569" strokeWidth="1.2" />
        </svg>
      );
    case 'christmas-carol':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="cc-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#cc-sky)" />
          {/* Snowflakes */}
          <circle cx="70" cy="60" r="2.5" fill="#fff" opacity="0.75" />
          <circle cx="130" cy="95" r="2" fill="#fff" opacity="0.6" />
          <circle cx="290" cy="70" r="3" fill="#fff" opacity="0.7" />
          <circle cx="335" cy="120" r="2" fill="#fff" opacity="0.65" />
          <circle cx="95" cy="145" r="2" fill="#fff" opacity="0.55" />
          {/* Snowy rooftops */}
          <path d="M0 245 Q120 228 240 242 T400 236 L400 300 L0 300 Z" fill="#f1f5f9" />
          {/* Warm Victorian lantern */}
          <rect x="196" y="135" width="8" height="120" fill="#0f172a" />
          <circle cx="200" cy="108" r="44" fill="#fef08a" opacity="0.22" />
          <polygon points="180,90 220,90 212,135 188,135" fill="#fde047" stroke="#0f172a" strokeWidth="3" />
          <polygon points="175,90 200,72 225,90" fill="#0f172a" />
          {/* Holly sprigs */}
          <circle cx="195" cy="252" r="4" fill="#dc2626" />
          <circle cx="205" cy="254" r="4" fill="#dc2626" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#e2e8f0" />
          <circle cx="200" cy="150" r="56" fill="#cbd5e1" />
          <path d="M168 172 L200 118 L232 172 Z" fill="#64748b" />
        </svg>
      );
  }
}

export const StoryIllustration: React.FC<StoryIllustrationProps> = ({
  story,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(story.illustrationPath) && !imgFailed;

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 border border-slate-200 ${aspectClass} ${className}`}
    >
      {showImage ? (
        <img
          src={story.illustrationPath}
          alt={`Classic storybook illustration for ${story.title}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full relative">
          {renderCustomPlateSvg(story.illustrationKey)}
          <div className="pointer-events-none absolute inset-3 border border-slate-900/10" />
        </div>
      )}
    </div>
  );
};
