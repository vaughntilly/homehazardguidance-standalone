import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export const IllustratedCamera = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Body */}
    <rect x="8" y="20" width="48" height="34" rx="6" fill="#F9E4B7" stroke="#3A3A3A" strokeWidth="2.5"/>
    {/* Lens bump */}
    <rect x="22" y="14" width="20" height="8" rx="3" fill="#A8D8A8" stroke="#3A3A3A" strokeWidth="2.5"/>
    {/* Lens outer */}
    <circle cx="32" cy="37" r="12" fill="#87CEEB" stroke="#3A3A3A" strokeWidth="2.5"/>
    {/* Lens inner */}
    <circle cx="32" cy="37" r="7" fill="#E8F4FD" stroke="#3A3A3A" strokeWidth="2"/>
    {/* Lens highlight */}
    <circle cx="29" cy="34" r="2.5" fill="white" opacity="0.8"/>
    {/* Flash */}
    <circle cx="48" cy="26" r="3" fill="#FFD700" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* Small star decoration */}
    <path d="M12 16l1.5 3 3 0.5-2 2 0.5 3L12 23l-3 1.5 0.5-3-2-2 3-0.5z" fill="#FFD700" stroke="#3A3A3A" strokeWidth="1"/>
  </svg>
);

export const IllustratedShield = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Shield body */}
    <path d="M32 6C32 6 12 14 12 14V34C12 46 32 58 32 58C32 58 52 46 52 34V14C52 14 32 6 32 6Z" fill="#A8D8A8" stroke="#3A3A3A" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* Inner shield */}
    <path d="M32 14C32 14 18 20 18 20V32C18 41 32 50 32 50C32 50 46 41 46 32V20C46 20 32 14 32 14Z" fill="#C8E6C8" stroke="#3A3A3A" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* Checkmark */}
    <path d="M24 33L30 39L40 27" stroke="#2D7D46" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Sparkle */}
    <circle cx="50" cy="10" r="2" fill="#FFD700"/>
    <circle cx="14" cy="8" r="1.5" fill="#FFD700"/>
  </svg>
);

export const IllustratedHome = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Roof */}
    <path d="M32 8L6 30H14V54H50V30H58L32 8Z" fill="#F9E4B7" stroke="#3A3A3A" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* Wall */}
    <rect x="14" y="30" width="36" height="24" fill="#FADCAA" stroke="#3A3A3A" strokeWidth="2"/>
    {/* Door */}
    <rect x="26" y="38" width="12" height="16" rx="2" fill="#E8906C" stroke="#3A3A3A" strokeWidth="2"/>
    {/* Doorknob */}
    <circle cx="35" cy="47" r="1.5" fill="#FFD700" stroke="#3A3A3A" strokeWidth="1"/>
    {/* Window left */}
    <rect x="17" y="34" width="7" height="7" rx="1" fill="#87CEEB" stroke="#3A3A3A" strokeWidth="1.5"/>
    <line x1="20.5" y1="34" x2="20.5" y2="41" stroke="#3A3A3A" strokeWidth="1"/>
    <line x1="17" y1="37.5" x2="24" y2="37.5" stroke="#3A3A3A" strokeWidth="1"/>
    {/* Window right */}
    <rect x="40" y="34" width="7" height="7" rx="1" fill="#87CEEB" stroke="#3A3A3A" strokeWidth="1.5"/>
    <line x1="43.5" y1="34" x2="43.5" y2="41" stroke="#3A3A3A" strokeWidth="1"/>
    <line x1="40" y1="37.5" x2="47" y2="37.5" stroke="#3A3A3A" strokeWidth="1"/>
    {/* Chimney */}
    <rect x="42" y="12" width="6" height="14" rx="1" fill="#E8906C" stroke="#3A3A3A" strokeWidth="2"/>
    {/* Smoke */}
    <path d="M45 10C45 8 47 7 47 5" stroke="#B0B0B0" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    {/* Heart on roof */}
    <path d="M32 18C32 18 29 15 27 17C25 19 28 22 32 25C36 22 39 19 37 17C35 15 32 18 32 18Z" fill="#FF6B8A" stroke="#3A3A3A" strokeWidth="1.5"/>
  </svg>
);

export const IllustratedFileText = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Paper */}
    <path d="M14 8H40L50 18V56H14V8Z" fill="#F5F0E6" stroke="#3A3A3A" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* Fold */}
    <path d="M40 8V18H50" fill="#E0D8C8" stroke="#3A3A3A" strokeWidth="2" strokeLinejoin="round"/>
    {/* Lines */}
    <line x1="20" y1="26" x2="44" y2="26" stroke="#87CEEB" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="20" y1="33" x2="40" y2="33" stroke="#A8D8A8" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="20" y1="40" x2="42" y2="40" stroke="#F9E4B7" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="20" y1="47" x2="36" y2="47" stroke="#FFB4C8" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Star decoration */}
    <path d="M10 12l1 2.5 2.5 0.5-1.5 1.5 0.5 2.5L10 17.5 7.5 19l0.5-2.5L6.5 15l2.5-0.5z" fill="#FFD700" stroke="#3A3A3A" strokeWidth="0.8"/>
  </svg>
);

export const IllustratedCheckCircle = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Circle */}
    <circle cx="32" cy="32" r="24" fill="#A8D8A8" stroke="#3A3A3A" strokeWidth="2.5"/>
    {/* Inner circle */}
    <circle cx="32" cy="32" r="18" fill="#C8E6C8" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* Check */}
    <path d="M22 33L29 40L42 25" stroke="#2D7D46" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Sparkles */}
    <circle cx="54" cy="12" r="2" fill="#FFD700"/>
    <circle cx="10" cy="14" r="1.5" fill="#FFD700"/>
    <circle cx="56" cy="48" r="1.5" fill="#FF6B8A"/>
  </svg>
);

export const IllustratedAlertTriangle = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Triangle */}
    <path d="M32 8L4 56H60L32 8Z" fill="#FFD700" stroke="#3A3A3A" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* Inner triangle */}
    <path d="M32 18L12 52H52L32 18Z" fill="#FFE566" stroke="#3A3A3A" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* Exclamation */}
    <rect x="29.5" y="28" width="5" height="14" rx="2.5" fill="#E8906C" stroke="#3A3A3A" strokeWidth="1.5"/>
    <circle cx="32" cy="48" r="3" fill="#E8906C" stroke="#3A3A3A" strokeWidth="1.5"/>
  </svg>
);

export const IllustratedInfo = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Circle */}
    <circle cx="32" cy="32" r="24" fill="#87CEEB" stroke="#3A3A3A" strokeWidth="2.5"/>
    <circle cx="32" cy="32" r="18" fill="#B8E0F5" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* i dot */}
    <circle cx="32" cy="22" r="3" fill="#3A3A3A"/>
    {/* i stem */}
    <rect x="29" y="29" width="6" height="16" rx="3" fill="#3A3A3A"/>
    {/* Sparkle */}
    <circle cx="54" cy="14" r="1.5" fill="#FFD700"/>
  </svg>
);

export const IllustratedVideo = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Body */}
    <rect x="6" y="16" width="38" height="32" rx="5" fill="#E8906C" stroke="#3A3A3A" strokeWidth="2.5"/>
    {/* Lens/viewfinder */}
    <path d="M44 24L58 16V48L44 40V24Z" fill="#FFD700" stroke="#3A3A3A" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* Lens circle */}
    <circle cx="25" cy="32" r="8" fill="#FFE566" stroke="#3A3A3A" strokeWidth="2"/>
    <circle cx="25" cy="32" r="4" fill="#F9E4B7" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* Record dot */}
    <circle cx="12" cy="22" r="2.5" fill="#FF4444" stroke="#3A3A3A" strokeWidth="1"/>
    {/* Star */}
    <path d="M52 8l1 2 2 0.5-1.5 1.5 0.5 2L52 12.5 50 14l0.5-2L49 10.5l2-0.5z" fill="#FFD700" stroke="#3A3A3A" strokeWidth="0.8"/>
  </svg>
);

export const IllustratedImage = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Frame */}
    <rect x="6" y="12" width="52" height="40" rx="5" fill="#F5F0E6" stroke="#3A3A3A" strokeWidth="2.5"/>
    {/* Sky */}
    <rect x="10" y="16" width="44" height="32" rx="2" fill="#87CEEB"/>
    {/* Sun */}
    <circle cx="44" cy="24" r="5" fill="#FFD700" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* Mountain */}
    <path d="M10 48L24 28L34 40L38 34L54 48H10Z" fill="#A8D8A8" stroke="#3A3A3A" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* Flower */}
    <circle cx="18" cy="38" r="2" fill="#FF6B8A"/>
    <circle cx="42" cy="36" r="1.5" fill="#FFD700"/>
  </svg>
);

export const IllustratedHazardReview = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* House body */}
    <path d="M32 14L14 28V46H50V28L32 14Z" fill="#F9E4B7" stroke="#3A3A3A" strokeWidth="2" strokeLinejoin="round"/>
    {/* Roof */}
    <path d="M32 14L10 30H54L32 14Z" fill="#E8906C" stroke="#3A3A3A" strokeWidth="2" strokeLinejoin="round"/>
    {/* Door */}
    <rect x="28" y="36" width="8" height="10" rx="1.5" fill="#87CEEB" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* Window */}
    <rect x="18" y="32" width="6" height="6" rx="1" fill="#87CEEB" stroke="#3A3A3A" strokeWidth="1.5"/>
    <line x1="21" y1="32" x2="21" y2="38" stroke="#3A3A3A" strokeWidth="1"/>
    <line x1="18" y1="35" x2="24" y2="35" stroke="#3A3A3A" strokeWidth="1"/>
    {/* Magnifying glass */}
    <circle cx="46" cy="18" r="9" fill="#A8D8A8" stroke="#3A3A3A" strokeWidth="2.5"/>
    <circle cx="46" cy="18" r="5.5" fill="#C8E6C8" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* Magnifying glass handle */}
    <line x1="52" y1="24" x2="58" y2="30" stroke="#3A3A3A" strokeWidth="3" strokeLinecap="round"/>
    {/* Check inside magnifier */}
    <path d="M42.5 18.5L45 21L50 15.5" stroke="#2D7D46" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Sparkle */}
    <circle cx="10" cy="12" r="1.5" fill="#FFD700"/>
    <circle cx="58" cy="42" r="2" fill="#FFD700"/>
  </svg>
);

export const IllustratedShoppingCart = ({ className = "", size = 48 }: IconProps) => (
  <svg viewBox="0 0 64 64" width={size} height={size} className={className} fill="none">
    {/* Cart body */}
    <path d="M16 20H54L48 42H22L16 20Z" fill="#F9E4B7" stroke="#3A3A3A" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* Handle */}
    <path d="M16 20L12 10H6" stroke="#3A3A3A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Cart lines */}
    <line x1="20" y1="28" x2="50" y2="28" stroke="#3A3A3A" strokeWidth="1.5"/>
    <line x1="22" y1="35" x2="48" y2="35" stroke="#3A3A3A" strokeWidth="1.5"/>
    {/* Wheels */}
    <circle cx="26" cy="50" r="4" fill="#E8906C" stroke="#3A3A3A" strokeWidth="2"/>
    <circle cx="44" cy="50" r="4" fill="#E8906C" stroke="#3A3A3A" strokeWidth="2"/>
    {/* Items peeking out */}
    <circle cx="30" cy="18" r="3" fill="#FF6B8A" stroke="#3A3A3A" strokeWidth="1.5"/>
    <rect x="37" y="14" width="6" height="8" rx="1" fill="#A8D8A8" stroke="#3A3A3A" strokeWidth="1.5"/>
  </svg>
);

export const IllustratedGauge = ({ className = "", size = 48, value = 50 }: IconProps & { value?: number }) => {
  // value 0-100 maps to 180° arc (left=0, right=100)
  const clampedValue = Math.max(0, Math.min(100, value));
  const angle = -180 + (clampedValue / 100) * 180; // -180 (left) to 0 (right)
  const rad = (angle * Math.PI) / 180;
  const needleX = 32 + 18 * Math.cos(rad);
  const needleY = 44 + 18 * Math.sin(rad);

  return (
    <svg viewBox="0 0 64 52" width={size} height={size * 0.8125} className={className} fill="none">
      {/* Outer arc background */}
      <path d="M6 44A26 26 0 0 1 58 44" fill="#F5F0E6" stroke="#3A3A3A" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Red zone (0-33) */}
      <path d="M6 44A26 26 0 0 1 15.5 21.5" stroke="#E8906C" strokeWidth="6" strokeLinecap="round" fill="none"/>
      {/* Amber zone (33-66) */}
      <path d="M15.5 21.5A26 26 0 0 1 48.5 21.5" stroke="#FFD700" strokeWidth="6" strokeLinecap="round" fill="none"/>
      {/* Green zone (66-100) */}
      <path d="M48.5 21.5A26 26 0 0 1 58 44" stroke="#A8D8A8" strokeWidth="6" strokeLinecap="round" fill="none"/>
      {/* Needle */}
      <line x1="32" y1="44" x2={needleX} y2={needleY} stroke="#3A3A3A" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Center hub */}
      <circle cx="32" cy="44" r="4" fill="#E8906C" stroke="#3A3A3A" strokeWidth="2"/>
      {/* Sparkles */}
      <circle cx="8" cy="10" r="1.5" fill="#FFD700"/>
      <circle cx="56" cy="10" r="2" fill="#FFD700"/>
    </svg>
  );
};

