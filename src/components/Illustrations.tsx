import React from 'react';
import { ServiceItem } from '../data/portfolio';

/**
 * Fully articulated walking hero scene in exact two26.studio orange (#FF5400),
 * black (#000000), and warm off-white (#FDF8F5).
 * Each character has independent hip-pivoted front/back legs, shoulder-pivoted
 * arms, torso bob, head nod, and swinging sign — plus 4-legged walking cats!
 */
export const HeroScene: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`hero-scene-svg ${className}`}
    viewBox="0 0 1440 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Two animated characters walking with WEB and DEV signs alongside two walking studio cats"
    role="img"
  >
    <defs>
      <filter id="risoSpeckle" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.13 0"
          in="noise"
          result="alphaNoise"
        />
        <feComposite in="alphaNoise" in2="SourceGraphic" operator="in" result="maskedNoise" />
        <feBlend in="SourceGraphic" in2="maskedNoise" mode="multiply" />
      </filter>
    </defs>

    {/* Ground shadows that pulse subtly with stride */}
    <ellipse className="walk-shadow walk-shadow--l" cx="566" cy="494" rx="88" ry="8" fill="#000" opacity="0.08" />
    <ellipse className="walk-shadow walk-shadow--r" cx="876" cy="494" rx="98" ry="8" fill="#000" opacity="0.08" />
    <ellipse className="walk-shadow walk-shadow--cl" cx="210" cy="494" rx="60" ry="7" fill="#000" opacity="0.08" />
    <ellipse className="walk-shadow walk-shadow--cr" cx="1238" cy="494" rx="60" ry="7" fill="#000" opacity="0.08" />

    {/* ============ LEFT WALKING ORANGE TABBY CAT ============ */}
    <g transform="translate(122, 366)">
      <g className="cat-stride cat-stride--orange">
        {/* Back far leg */}
        <g className="cat-leg cat-leg--a" style={{ transformOrigin: '48px 78px' }}>
          <path d="M40 78 L34 118 L52 118 L56 80" fill="#FF5400" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        {/* Front far leg */}
        <g className="cat-leg cat-leg--b" style={{ transformOrigin: '104px 78px' }}>
          <path d="M96 78 L92 118 L108 118 L112 80" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        {/* Tail wag */}
        <g className="hero-cat-tail" style={{ transformOrigin: '36px 52px' }}>
          <path d="M28 52 C10 38, 12 4, 24 0 C32 -2, 34 8, 28 24 C25 34, 34 44, 42 48" fill="#FF5400" stroke="#000" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Body */}
        <path
          d="M26 52 C34 36, 84 36, 112 48 C126 54, 128 76, 114 84 C96 92, 46 90, 30 78 C20 71, 20 60, 26 52 Z"
          fill="#FF5400"
          stroke="#000"
          strokeWidth="3.2"
          filter="url(#risoSpeckle)"
        />
        <path d="M52 84 C68 88, 92 86, 108 78 C114 73, 108 66, 94 70 C78 74, 58 76, 52 84 Z" fill="#FDF8F5" />
        <path d="M52 44 L58 60 L64 43 M72 42 L78 58 L84 42 M90 44 L94 56" stroke="#000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        {/* Back near leg */}
        <g className="cat-leg cat-leg--b" style={{ transformOrigin: '60px 78px' }}>
          <path d="M52 78 L58 118 L74 118 L68 80" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        {/* Front near leg */}
        <g className="cat-leg cat-leg--a" style={{ transformOrigin: '112px 76px' }}>
          <path d="M104 78 L112 118 L128 114 L116 78" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        {/* Head gentle nod */}
        <g className="cat-head" style={{ transformOrigin: '118px 48px' }}>
          <path d="M108 42 C112 24, 124 18, 138 22 C152 26, 158 40, 152 54 C146 66, 124 68, 112 58 Z" fill="#FF5400" stroke="#000" strokeWidth="3.2" />
          <path d="M126 52 C136 48, 152 46, 152 56 C148 64, 132 66, 124 60 Z" fill="#FDF8F5" />
          <path d="M116 28 L116 10 L130 22" fill="#FF5400" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
          <path d="M134 22 L144 8 L148 28" fill="#FF5400" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="136" cy="40" r="2.8" fill="#000" />
          <circle cx="148" cy="41" r="2.4" fill="#000" />
          <path d="M150 48 L155 47 L152 52 Z" fill="#000" />
          <path d="M154 50 L168 48 M154 54 L168 57 M128 54 L118 55" stroke="#000" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      </g>
    </g>

    {/* ============ LEFT WALKING CHARACTER (WEB) ============ */}
    <g transform="translate(432, 82)">
      <g className="walker-bob walker-bob--left">
        {/* Back leg swinging from hip (136, 232) */}
        <g className="leg-swing leg-swing--left-back" style={{ transformOrigin: '134px 232px' }}>
          <path d="M114 232 L114 374 L152 374 L156 232 Z" fill="#EBE3DE" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
          <g className="shoe-flex shoe-flex--left-back" style={{ transformOrigin: '132px 374px' }}>
            <path d="M108 370 L154 370 L176 394 C180 400, 176 410, 166 410 L102 410 C96 410, 98 390, 108 370 Z" fill="#FDF8F5" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M102 394 L174 394 L172 410 L100 410 Z" fill="#000" />
            <path d="M118 380 L146 381" stroke="#000" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>

        {/* Front leg swinging opposite from hip (140, 232) */}
        <g className="leg-swing leg-swing--left-front" style={{ transformOrigin: '140px 232px' }}>
          <path d="M118 232 L120 374 L158 374 L162 232 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
          <g className="shoe-flex shoe-flex--left-front" style={{ transformOrigin: '138px 374px' }}>
            <path d="M114 370 L160 370 L184 394 C188 401, 184 410, 174 410 L108 410 C102 410, 104 390, 114 370 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M108 394 L182 394 L180 410 L106 410 Z" fill="#000" />
            <path d="M124 381 L154 382" stroke="#000" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>

        {/* Upper torso gentle lean + bob */}
        <g className="torso-sway torso-sway--left" style={{ transformOrigin: '138px 230px' }}>
          <path
            d="M96 104 C100 86, 144 80, 170 96 C186 106, 192 150, 186 242 L90 248 C86 188, 88 132, 96 104 Z"
            fill="#FF5400"
            stroke="#000"
            strokeWidth="3.6"
            strokeLinejoin="round"
            filter="url(#risoSpeckle)"
          />
          <path d="M130 88 L142 120 L160 90" fill="#FDF8F5" stroke="#000" strokeWidth="3.1" strokeLinejoin="round" />
          <path d="M142 120 L140 244" stroke="#000" strokeWidth="2.6" />

          {/* Head */}
          <g className="head-nod head-nod--left" style={{ transformOrigin: '144px 86px' }}>
            <path d="M130 74 L130 96 L156 96 L156 72 Z" fill="#E9A882" stroke="#000" strokeWidth="3.3" />
            <path d="M122 36 C128 16, 160 12, 174 30 C182 42, 180 70, 164 80 C148 88, 126 80, 122 58 Z" fill="#E9A882" stroke="#000" strokeWidth="3.5" />
            <path d="M124 52 C114 50, 114 68, 124 68" fill="#E9A882" stroke="#000" strokeWidth="3.1" />
            <path d="M116 44 C110 22, 124 6, 148 6 C168 6, 182 12, 182 26 C182 34, 166 30, 154 30 C138 30, 132 40, 130 52 Z" fill="#1B1210" stroke="#000" strokeWidth="3.3" strokeLinejoin="round" />
            <path d="M142 40 L178 38 L176 52 C175 56, 160 58, 154 52 L146 51 Z" fill="#000" stroke="#000" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M142 43 L124 50" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            <path d="M152 42 L157 50" stroke="#FDF8F5" strokeWidth="2.3" strokeLinecap="round" opacity="0.65" />
            <path d="M158 64 C164 66, 170 64, 173 61" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M140 73 C150 81, 164 82, 172 73" stroke="#1B1210" strokeWidth="3.6" strokeLinecap="round" opacity="0.72" />
          </g>

          {/* Swinging placard sign: WEB */}
          <g className="sign-sway sign-sway--left" style={{ transformOrigin: '125px 150px' }}>
            <g transform="translate(8, 142) rotate(-2.5)">
              <rect x="0" y="0" width="234" height="114" rx="4" fill="#FFFFFF" stroke="#000" strokeWidth="3.3" />
              <text
                x="117"
                y="80"
                textAnchor="middle"
                fontFamily="var(--font-primary)"
                fontWeight="800"
                fontSize="82"
                letterSpacing="0.02em"
                fill="#FF5400"
                stroke="#000"
                strokeWidth="3.2"
                paintOrder="stroke fill"
              >
                WEB
              </text>
            </g>
          </g>

          {/* Holding arm overlapping sign */}
          <g className="arm-swing arm-swing--left" style={{ transformOrigin: '112px 116px' }}>
            <path
              d="M104 114 C94 138, 98 182, 122 200 L138 188 C120 172, 114 144, 122 122"
              fill="#FF5400"
              stroke="#000"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#risoSpeckle)"
            />
            <path d="M124 192 C134 186, 146 190, 148 200 C149 208, 138 218, 128 214 C120 210, 118 198, 124 192 Z" fill="#E9A882" stroke="#000" strokeWidth="3.1" />
          </g>
        </g>
      </g>
    </g>

    {/* ============ RIGHT WALKING CHARACTER (DEV) ============ */}
    <g transform="translate(700, 86)">
      <g className="walker-bob walker-bob--right">
        {/* Back flared leg swinging from hip (164, 224) */}
        <g className="leg-swing leg-swing--right-back" style={{ transformOrigin: '164px 224px' }}>
          <path d="M142 224 L118 370 L172 374 L182 224 Z" fill="#E84B00" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" filter="url(#risoSpeckle)" />
          <g className="shoe-flex shoe-flex--right-back" style={{ transformOrigin: '142px 370px' }}>
            <path d="M114 368 L170 368 L192 392 C196 400, 192 408, 180 408 L108 408 C100 408, 102 388, 114 368 Z" fill="#FDF8F5" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M106 392 L190 392 L188 408 L104 408 Z" fill="#000" />
          </g>
        </g>

        {/* Front flared leg swinging opposite from hip (168, 224) */}
        <g className="leg-swing leg-swing--right-front" style={{ transformOrigin: '168px 224px' }}>
          <path d="M148 224 L144 374 L204 372 L188 224 Z" fill="#FF5400" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" filter="url(#risoSpeckle)" />
          <g className="shoe-flex shoe-flex--right-front" style={{ transformOrigin: '174px 372px' }}>
            <path d="M144 370 L204 370 L226 394 C230 402, 226 410, 214 410 L140 410 C132 410, 134 388, 144 370 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M136 394 L224 394 L222 410 L134 410 Z" fill="#000" />
            <path d="M154 381 L188 382" stroke="#000" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>

        {/* Upper torso */}
        <g className="torso-sway torso-sway--right" style={{ transformOrigin: '168px 220px' }}>
          {/* Waving back arm */}
          <g className="arm-wave" style={{ transformOrigin: '188px 108px' }}>
            <path d="M186 100 C210 104, 234 124, 238 146 C240 156, 232 164, 220 158 L204 138" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M222 122 C230 104, 244 102, 246 116 C248 128, 240 144, 226 146" fill="#F4C7A6" stroke="#000" strokeWidth="3.1" strokeLinejoin="round" />
          </g>

          <path d="M138 92 C150 78, 184 80, 194 104 C210 138, 216 182, 214 224 L144 228 C140 190, 132 130, 138 92 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.6" strokeLinejoin="round" />
          <path d="M148 74 L178 72 L182 94 L144 96 Z" fill="#FFFFFF" stroke="#000" strokeWidth="3.3" strokeLinejoin="round" />

          {/* Head */}
          <g className="head-nod head-nod--right" style={{ transformOrigin: '164px 76px' }}>
            <path d="M132 36 C134 16, 162 8, 180 22 C190 32, 186 62, 168 74 C152 82, 130 68, 132 36 Z" fill="#F4C7A6" stroke="#000" strokeWidth="3.4" />
            <path d="M148 16 C168 4, 198 14, 198 44 C198 58, 212 70, 206 84 C202 100, 184 98, 178 84 C172 70, 180 52, 170 38 C162 28, 148 34, 148 16 Z" fill="#4A2116" stroke="#000" strokeWidth="3.4" strokeLinejoin="round" />
            <circle cx="145" cy="43" r="2.8" fill="#000" />
            <path d="M136 34 L148 32" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M132 52 L128 56 L134 58" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M138 62 C144 68, 154 66, 156 60" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
          </g>

          {/* Swinging placard sign: DEV */}
          <g className="sign-sway sign-sway--right" style={{ transformOrigin: '204px 146px' }}>
            <g transform="translate(88, 136) rotate(3)">
              <rect x="0" y="0" width="234" height="114" rx="4" fill="#FFFFFF" stroke="#000" strokeWidth="3.3" />
              <text
                x="117"
                y="80"
                textAnchor="middle"
                fontFamily="var(--font-primary)"
                fontWeight="800"
                fontSize="82"
                letterSpacing="0.02em"
                fill="#FF5400"
                stroke="#000"
                strokeWidth="3.2"
                paintOrder="stroke fill"
              >
                DEV
              </text>
            </g>
          </g>

          {/* Front arm hugging sign */}
          <g className="arm-swing arm-swing--right" style={{ transformOrigin: '166px 120px' }}>
            <path d="M172 114 C188 144, 190 190, 160 212 L144 196 C168 180, 166 150, 156 124" fill="#FFFFFF" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M150 196 C140 192, 128 196, 128 208 C128 218, 140 222, 150 216 Z" fill="#F4C7A6" stroke="#000" strokeWidth="3.1" />
          </g>
        </g>
      </g>
    </g>

    {/* ============ RIGHT WALKING TUXEDO CAT ============ */}
    <g transform="translate(1152, 370)">
      <g className="cat-stride cat-stride--tux">
        <g className="cat-leg cat-leg--b" style={{ transformOrigin: '48px 78px' }}>
          <path d="M40 78 L34 114 L52 114 L58 80" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        <g className="cat-leg cat-leg--a" style={{ transformOrigin: '112px 78px' }}>
          <path d="M108 82 L106 114 L122 114 L124 84" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        <g className="hero-cat-tail" style={{ transformOrigin: '44px 52px' }}>
          <path d="M36 52 C20 38, 22 8, 34 0 C42 -4, 46 6, 40 24 C36 36, 46 46, 54 50" fill="#000" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d="M30 52 C42 36, 94 34, 124 46 C138 52, 142 74, 128 84 C110 96, 56 94, 34 80 C24 73, 24 60, 30 52 Z" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" />
        <path d="M44 46 C62 36, 98 36, 114 52 C104 66, 64 66, 44 58 Z" fill="#000" />
        <ellipse cx="64" cy="76" rx="14" ry="11" fill="#000" />
        <g className="cat-leg cat-leg--a" style={{ transformOrigin: '68px 80px' }}>
          <path d="M58 80 L66 114 L82 114 L76 80" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        <g className="cat-leg cat-leg--b" style={{ transformOrigin: '122px 78px' }}>
          <path d="M120 80 L128 112 L144 108 L128 80" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
        <g className="cat-head" style={{ transformOrigin: '126px 48px' }}>
          <path d="M118 44 C122 24, 136 18, 150 22 C164 26, 168 42, 162 56 C154 68, 132 70, 120 60 Z" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" />
          <path d="M138 20 C156 18, 168 32, 164 46 C156 44, 142 36, 138 20 Z" fill="#000" />
          <path d="M126 28 L126 10 L140 22" fill="#FDF8F5" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
          <path d="M144 22 L156 8 L160 28" fill="#000" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="148" cy="41" r="2.7" fill="#000" />
          <circle cx="159" cy="41" r="2.4" fill="#000" />
          <path d="M161 48 L166 47 L163 52 Z" fill="#000" />
          <path d="M165 50 L178 48 M165 54 L178 57" stroke="#000" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      </g>
    </g>
  </svg>
);

export const ServiceIcon: React.FC<{ type: ServiceItem['iconType']; className?: string }> = ({
  type,
  className = '',
}) => {
  const shared = {
    className: `service-svg ${className}`,
    viewBox: '0 0 120 120',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true as const,
  };

  switch (type) {
    case 'uiux':
      return (
        <svg {...shared}>
          <rect x="14" y="20" width="82" height="72" rx="14" fill="#FF5400" stroke="#000" strokeWidth="4.2" transform="rotate(-6 55 56)" />
          <rect x="26" y="34" width="32" height="22" rx="5" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" transform="rotate(-6 42 45)" />
          <rect x="64" y="32" width="22" height="44" rx="5" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" transform="rotate(-6 75 54)" />
          <circle cx="42" cy="70" r="8" fill="#000" />
          <g transform="translate(66, 48) rotate(36)">
            <rect x="0" y="0" width="16" height="48" rx="3" fill="#FDF8F5" stroke="#000" strokeWidth="3.6" />
            <path d="M0 48 L8 64 L16 48 Z" fill="#000" />
            <rect x="0" y="0" width="16" height="12" rx="2" fill="#FF5400" stroke="#000" strokeWidth="3.2" />
          </g>
        </svg>
      );
    case 'webdev':
      return (
        <svg {...shared}>
          <rect x="12" y="22" width="96" height="74" rx="14" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" transform="rotate(4 60 59)" />
          <path d="M15 44 L106 50" stroke="#000" strokeWidth="4" />
          <circle cx="28" cy="34" r="4" fill="#FF5400" stroke="#000" strokeWidth="2.4" />
          <circle cx="42" cy="35" r="4" fill="#000" />
          <path d="M44 64 L32 74 L44 82" stroke="#FF5400" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M76 66 L88 76 L76 84" stroke="#FF5400" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 58 L54 88" stroke="#000" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case 'shopify':
      return (
        <svg {...shared}>
          <path d="M26 38 L94 38 L100 100 C100 104, 96 106, 92 106 L28 106 C24 106, 20 104, 20 100 Z" fill="#FF5400" stroke="#000" strokeWidth="4.2" strokeLinejoin="round" transform="rotate(-4 60 72)" />
          <path d="M42 40 C42 18, 76 16, 78 40" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" transform="rotate(-4 60 32)" />
          <circle cx="60" cy="70" r="21" fill="#FDF8F5" stroke="#000" strokeWidth="3.8" />
          <path d="M60 56 C52 56, 48 64, 60 70 C72 76, 68 84, 58 84 M60 52 L60 88" stroke="#000" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'responsive':
      return (
        <svg {...shared}>
          <rect x="10" y="24" width="76" height="58" rx="10" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" transform="rotate(-5 48 53)" />
          <rect x="20" y="34" width="56" height="36" rx="4" fill="#FF5400" stroke="#000" strokeWidth="3" transform="rotate(-5 48 52)" />
          <path d="M36 86 L62 84 L68 96 L32 98 Z" fill="#000" />
          <rect x="68" y="42" width="40" height="64" rx="9" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" transform="rotate(6 88 74)" />
          <rect x="75" y="52" width="26" height="38" rx="4" fill="#FF5400" stroke="#000" strokeWidth="2.8" transform="rotate(6 88 71)" />
          <circle cx="87" cy="96" r="3" fill="#000" />
        </svg>
      );
    case 'cms':
      return (
        <svg {...shared}>
          <rect x="16" y="18" width="46" height="44" rx="10" fill="#FF5400" stroke="#000" strokeWidth="4.2" transform="rotate(-6 39 40)" />
          <rect x="66" y="26" width="38" height="36" rx="10" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" transform="rotate(6 85 44)" />
          <rect x="18" y="68" width="84" height="34" rx="10" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" transform="rotate(-2 60 85)" />
          <circle cx="38" cy="40" r="9" fill="#FDF8F5" stroke="#000" strokeWidth="3.2" />
          <path d="M36 85 L84 83" stroke="#FF5400" strokeWidth="6" strokeLinecap="round" />
          <circle cx="54" cy="84" r="6" fill="#000" />
        </svg>
      );
    case 'management':
      return (
        <svg {...shared}>
          <path d="M60 12 L100 26 C100 66, 86 92, 60 108 C34 92, 20 66, 20 26 Z" fill="#FF5400" stroke="#000" strokeWidth="4.4" strokeLinejoin="round" transform="rotate(-4 60 60)" />
          <circle cx="60" cy="58" r="22" fill="#FDF8F5" stroke="#000" strokeWidth="3.8" />
          <path d="M49 58 L57 67 L73 49" stroke="#000" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="96" cy="22" r="9" fill="#000" />
          <circle cx="96" cy="22" r="3.5" fill="#FDF8F5" />
        </svg>
      );
  }
};

export const SleepingCatIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`cat-svg ${className}`}
    viewBox="0 0 559 358"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Sleeping black and white studio cat"
    role="img"
  >
    <ellipse cx="278" cy="296" rx="194" ry="14" fill="#000" opacity="0.06" />
    <g className="cat-zzz" fill="#000" fontFamily="var(--font-primary)" fontWeight="800">
      <text className="zzz-1" x="88" y="160" fontSize="34" transform="rotate(-14 88 160)">Z</text>
      <text className="zzz-2" x="72" y="114" fontSize="44" transform="rotate(-6 72 114)">Z</text>
      <text className="zzz-3" x="98" y="68" fontSize="54" transform="rotate(10 98 68)">Z</text>
    </g>
    <g className="cat-body">
      <path d="M428 272 C474 276, 496 250, 480 218 C468 196, 450 206, 456 226 C460 238, 448 254, 428 256" fill="#000" stroke="#000" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M126 226 C144 162, 240 144, 336 152 C406 158, 452 206, 442 260 C430 304, 350 306, 260 304 C180 302, 114 278, 126 226 Z" fill="#FFFFFF" stroke="#000" strokeWidth="4.6" strokeLinejoin="round" />
      <path d="M236 152 C300 144, 386 156, 422 202 C392 232, 318 228, 276 194 C252 176, 238 162, 236 152 Z" fill="#000" />
      <path d="M186 300 C234 302, 294 304, 320 286 C310 258, 228 252, 190 270 Z" fill="#000" />
      <path d="M376 164 C390 128, 418 124, 422 154 C424 176, 404 188, 386 184" fill="#FFFFFF" stroke="#000" strokeWidth="4.4" strokeLinejoin="round" />
      <path d="M328 154 C336 116, 370 112, 376 142 C378 158, 364 170, 346 168" fill="#FFFFFF" stroke="#000" strokeWidth="4.4" strokeLinejoin="round" />
      <path d="M196 192 C210 156, 242 158, 244 184 C246 204, 226 216, 206 208" fill="#FFFFFF" stroke="#000" strokeWidth="4.4" strokeLinejoin="round" />
      <circle cx="225" cy="177" r="4.2" fill="#F9B8B4" />
      <circle cx="401" cy="146" r="4.2" fill="#F9B8B4" />
      <path d="M108 218 C90 194, 118 172, 158 178 C190 182, 208 220, 198 256 C188 288, 142 298, 114 278 C92 262, 92 234, 108 218 Z" fill="#FFFFFF" stroke="#000" strokeWidth="4.6" />
      <path d="M108 218 C100 194, 124 174, 158 180 C148 206, 126 218, 108 218 Z" fill="#000" />
      <path d="M96 248 L72 272 L112 278" fill="#000" stroke="#000" strokeWidth="4.2" strokeLinejoin="round" />
      <path d="M150 286 L136 318 L174 294" fill="#FFFFFF" stroke="#000" strokeWidth="4.2" strokeLinejoin="round" />
      <path d="M136 224 C142 232, 152 232, 154 224" stroke="#000" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M164 246 C170 254, 180 254, 182 246" stroke="#000" strokeWidth="3.8" strokeLinecap="round" />
      <circle cx="144" cy="248" r="4.8" fill="#F9B8B4" stroke="#000" strokeWidth="2.2" />
      <path d="M128 256 C120 260, 126 268, 134 264" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      <path d="M112 248 L80 240 M114 258 L82 262" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <g className="cat-pointer">
      <path d="M362 218 L434 268 L402 278 L420 318 L396 328 L378 288 L354 306 Z" fill="#FF5400" stroke="#000" strokeWidth="4.2" strokeLinejoin="round" />
    </g>
  </svg>
);

export const ContactHandIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`contact-hand-svg ${className}`}
    viewBox="0 0 360 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g className="contact-card-note" transform="translate(76, 36) rotate(-5)">
      <rect x="6" y="8" width="218" height="162" rx="14" fill="#000" />
      <rect x="0" y="0" width="218" height="162" rx="14" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" />
      <text x="109" y="76" textAnchor="middle" fontFamily="var(--font-primary)" fontWeight="800" fontSize="64" letterSpacing="-0.02em" fill="#FF5400">
        LET’S
      </text>
      <text x="109" y="132" textAnchor="middle" fontFamily="var(--font-primary)" fontWeight="800" fontSize="64" letterSpacing="-0.02em" fill="#FF5400">
        TALK :)
      </text>
      <path d="M188 22 L192 34 L204 38 L192 42 L188 54 L184 42 L172 38 L184 34 Z" fill="#000" />
    </g>
    <g transform="translate(92, 162)">
      <path d="M52 108 L138 108 L158 214 L38 214 Z" fill="#000" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
      <path d="M48 128 L142 128 M45 152 L146 152 M41 178 L151 178" stroke="#FDF8F5" strokeWidth="10" strokeLinecap="round" />
      <path d="M50 38 C50 18, 134 16, 138 42 L138 108 L52 108 Z" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" strokeLinejoin="round" />
      <path d="M46 28 C28 18, 28 -10, 52 -12 C68 -14, 72 6, 70 28 C68 42, 54 44, 46 28 Z" fill="#FDF8F5" stroke="#000" strokeWidth="4.2" strokeLinejoin="round" />
      <path d="M84 44 L84 68 M104 44 L104 68 M122 46 L122 68" stroke="#000" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="94" cy="194" r="5" fill="#FF5400" />
    </g>
  </svg>
);

export const PathEndpoint: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 33 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="16.5" cy="19" rx="14" ry="17" transform="rotate(-14 16.5 19)" fill="#FF5400" stroke="#000" strokeWidth="3" />
    <ellipse cx="16.5" cy="19" rx="6" ry="8" transform="rotate(-14 16.5 19)" fill="#000" />
  </svg>
);
