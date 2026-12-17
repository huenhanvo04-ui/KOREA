// Các họa tiết trang trí cổ điển vẽ bằng SVG: tem thư, dấu bưu điện, đồng hồ bỏ túi, la bàn, sáp niêm phong

import React from 'react';

export const PostageStampSvg: React.FC<{
  label?: string;
  subLabel?: string;
  className?: string;
}> = ({ label = 'KOREA', subLabel = '1928', className = '' }) => (
  <svg
    viewBox="0 0 92 110"
    className={`select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M8,6 L14,6 A3,3 0 0,0 20,6 L26,6 A3,3 0 0,0 32,6 L38,6 A3,3 0 0,0 44,6 L50,6 A3,3 0 0,0 56,6 L62,6 A3,3 0 0,0 68,6 L74,6 A3,3 0 0,0 80,6 L84,6 L84,12 A3,3 0 0,0 84,18 L84,24 A3,3 0 0,0 84,30 L84,36 A3,3 0 0,0 84,42 L84,48 A3,3 0 0,0 84,54 L84,60 A3,3 0 0,0 84,66 L84,72 A3,3 0 0,0 84,78 L84,84 A3,3 0 0,0 84,90 L84,96 A3,3 0 0,0 84,102 L84,104 L80,104 A3,3 0 0,0 74,104 L68,104 A3,3 0 0,0 62,104 L56,104 A3,3 0 0,0 50,104 L44,104 A3,3 0 0,0 38,104 L32,104 A3,3 0 0,0 26,104 L20,104 A3,3 0 0,0 14,104 L8,104 L8,96 A3,3 0 0,0 8,90 L8,84 A3,3 0 0,0 8,78 L8,72 A3,3 0 0,0 8,66 L8,60 A3,3 0 0,0 8,54 L8,48 A3,3 0 0,0 8,42 L8,36 A3,3 0 0,0 8,30 L8,24 A3,3 0 0,0 8,18 L8,12 Z"
      fill="#FBF6EA"
      stroke="#5C4433"
      strokeWidth="1.2"
    />
    <rect
      x="15"
      y="14"
      width="62"
      height="82"
      fill="none"
      stroke="#731D2B"
      strokeWidth="1"
      strokeDasharray="2 2"
    />
    <rect x="19" y="18" width="54" height="50" fill="#EADBC0" stroke="#5C4433" strokeWidth="0.7" />
    {/* Hình bóng mái cung điện cổ */}
    <path
      d="M25,52 Q46,42 67,52 L63,56 L29,56 Z M33,56 L33,64 M41,56 L41,64 M51,56 L51,64 M59,56 L59,64 M26,64 L66,64"
      fill="none"
      stroke="#4E3422"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="56" cy="30" r="5" fill="#731D2B" opacity="0.82" />
    <text
      x="46"
      y="82"
      textAnchor="middle"
      fill="#731D2B"
      fontSize="8.5"
      fontFamily="Cormorant Garamond, serif"
      fontWeight="700"
      letterSpacing="1.5"
    >
      {label}
    </text>
    <text
      x="46"
      y="92"
      textAnchor="middle"
      fill="#5C4433"
      fontSize="7"
      fontFamily="Lora, serif"
    >
      {subLabel}
    </text>
  </svg>
);

export const PostmarkSealSvg: React.FC<{
  text?: string;
  className?: string;
}> = ({ text = 'SEOUL · POST', className = '' }) => (
  <svg
    viewBox="0 0 130 90"
    className={`select-none ${className}`}
    aria-hidden="true"
  >
    <g stroke="#5C4433" fill="none" opacity="0.55">
      <circle cx="45" cy="45" r="34" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="45" cy="45" r="25" strokeWidth="1" />
      <path d="M74,32 Q98,27 124,32" strokeWidth="1.2" />
      <path d="M76,42 Q100,37 126,42" strokeWidth="1.2" />
      <path d="M76,52 Q100,47 126,52" strokeWidth="1.2" />
      <path d="M74,62 Q98,57 124,62" strokeWidth="1.2" />
      <text
        x="45"
        y="43"
        textAnchor="middle"
        fill="#5C4433"
        stroke="none"
        fontSize="7.5"
        fontFamily="Cormorant Garamond, serif"
        fontWeight="700"
        letterSpacing="1"
      >
        {text}
      </text>
      <text
        x="45"
        y="53"
        textAnchor="middle"
        fill="#731D2B"
        stroke="none"
        fontSize="6.5"
        fontFamily="Lora, serif"
      >
        WINTER
      </text>
    </g>
  </svg>
);

export const PocketWatchSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 100 116" className={`select-none ${className}`} aria-hidden="true">
    <g fill="none" stroke="#6E4E2E">
      <circle cx="50" cy="14" r="7" strokeWidth="2" />
      <rect x="44" y="20" width="12" height="7" rx="1.5" fill="#B08844" strokeWidth="1.5" />
      <circle cx="50" cy="66" r="38" fill="#F5EBD6" stroke="#B08844" strokeWidth="3.5" />
      <circle cx="50" cy="66" r="32" stroke="#5C4433" strokeWidth="1.2" />
      <circle cx="50" cy="66" r="28" stroke="#B08844" strokeWidth="0.6" strokeDasharray="1.5 2.5" />
      {/* Kim đồng hồ */}
      <line x1="50" y1="66" x2="50" y2="44" stroke="#2F2015" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="66" x2="66" y2="59" stroke="#731D2B" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="50" cy="66" r="2.8" fill="#731D2B" stroke="none" />
      <text
        x="50"
        y="40"
        textAnchor="middle"
        fill="#5C4433"
        stroke="none"
        fontSize="6"
        fontFamily="Cormorant Garamond, serif"
        fontWeight="700"
      >
        XII
      </text>
      <text
        x="50"
        y="94"
        textAnchor="middle"
        fill="#5C4433"
        stroke="none"
        fontSize="6"
        fontFamily="Cormorant Garamond, serif"
        fontWeight="700"
      >
        VI
      </text>
    </g>
  </svg>
);

export const CompassRoseSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 120" className={`select-none ${className}`} aria-hidden="true">
    <g fill="none" stroke="#8A683C" opacity="0.6">
      <circle cx="60" cy="60" r="50" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="60" cy="60" r="38" strokeWidth="0.8" />
      <polygon points="60,12 66,54 60,60 54,54" fill="#731D2B" fillOpacity="0.65" stroke="none" />
      <polygon points="60,108 66,66 60,60 54,66" fill="#5C4433" fillOpacity="0.35" stroke="none" />
      <polygon points="108,60 66,66 60,60 66,54" fill="#5C4433" fillOpacity="0.35" stroke="none" />
      <polygon points="12,60 54,66 60,60 54,54" fill="#5C4433" fillOpacity="0.35" stroke="none" />
      <circle cx="60" cy="60" r="4" fill="#B08844" stroke="none" />
    </g>
  </svg>
);

export const WaxSealSvg: React.FC<{ monogram?: string; className?: string }> = ({
  monogram = 'KV',
  className = '',
}) => (
  <svg viewBox="0 0 72 72" className={`select-none ${className}`} aria-hidden="true">
    <path
      d="M36,5 C44,4 50,10 57,13 C63,16 67,24 66,32 C69,40 64,49 58,55 C52,61 45,67 36,66 C27,68 19,63 13,56 C7,50 4,42 7,34 C4,25 9,16 17,12 C23,8 29,6 36,5 Z"
      fill="#731D2B"
    />
    <circle cx="36" cy="36" r="22" fill="none" stroke="#E8DAC0" strokeWidth="1.2" opacity="0.7" />
    <text
      x="36"
      y="41"
      textAnchor="middle"
      fill="#F4ECDC"
      fontSize="16"
      fontFamily="Cormorant Garamond, serif"
      fontWeight="700"
      letterSpacing="1.5"
    >
      {monogram}
    </text>
  </svg>
);

export const InkDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 my-4 ${className}`} aria-hidden="true">
    <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#731D2B]/45" />
    <svg viewBox="0 0 36 18" className="w-8 h-4 text-[#731D2B]/75">
      <path
        d="M2,9 Q10,2 18,9 Q26,16 34,9 M18,2 L18,16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="18" cy="9" r="2.2" fill="currentColor" />
    </svg>
    <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#731D2B]/45" />
  </div>
);
