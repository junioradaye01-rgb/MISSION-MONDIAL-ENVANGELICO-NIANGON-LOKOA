import React from 'react';

interface LogoProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function Logo({ className = "h-12", style }: LogoProps) {
  return (
    <svg 
      viewBox="0 0 1000 240" 
      className={`w-auto h-full select-none transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${className}`}
      style={{
        filter: 'drop-shadow(0 4px 12px rgba(139, 92, 246, 0.15))',
        ...style
      }}
    >
      <defs>
        {/* Modern high-tech and warm gradients matching the church's theme */}
        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        
        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        
        <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="50%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
        
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        
        <linearGradient id="biblePagesGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>

      {/* LEFT PANEL: 2ME Monogram + Bible + Motto */}
      <g id="left-panel">
        {/* Stylized 2ME Monogram in rich gradient emerald green */}
        <g transform="translate(15, 10)">
          {/* Stylized custom vector '2' */}
          <path 
            d="M 35 75 Q 35 50, 75 50 Q 115 50, 115 80 Q 115 95, 95 110 L 35 125 H 115" 
            fill="none" 
            stroke="url(#greenGradient)" 
            strokeWidth="14" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          
          {/* Stylized custom vector 'M' */}
          <path 
            d="M 125 125 L 125 50 L 148 85 L 171 50 L 171 125" 
            fill="none" 
            stroke="url(#greenGradient)" 
            strokeWidth="14" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
                
          {/* Stylized custom vector 'E' */}
          <path 
            d="M 225 50 L 185 50 L 185 125 L 225 125 M 185 87.5 H 215" 
            fill="none" 
            stroke="url(#greenGradient)" 
            strokeWidth="14" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </g>
        
        {/* Stylized modern vector Open Bible */}
        <g transform="translate(260, 32)">
          {/* Left Page Shadow */}
          <path d="M 5 80 Q 30 75, 50 82 L 50 15 Q 30 8, 5 15 Z" fill="#000" opacity="0.3" />
          {/* Right Page Shadow */}
          <path d="M 50 82 Q 70 75, 95 80 L 95 15 Q 70 8, 50 15 Z" fill="#000" opacity="0.3" />
          
          {/* Left Page (White/Slate gradient) */}
          <path d="M 8 76 Q 30 71, 50 78 L 50 11 Q 30 4, 8 11 Z" fill="url(#biblePagesGrad)" stroke="#1E293B" strokeWidth="1.5" />
          {/* Right Page (White/Slate gradient) */}
          <path d="M 50 78 Q 70 71, 92 76 L 92 11 Q 70 4, 50 11 Z" fill="url(#biblePagesGrad)" stroke="#1E293B" strokeWidth="1.5" />
          
          {/* "BIBLE" text in clean modern sans-serif */}
          <text x="71" y="46" fontSize="11" fontWeight="900" fill="#0F172A" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.8">BIBLE</text>
          
          {/* Golden ribbon hanging down */}
          <path d="M 50 78 Q 50 90, 54 97 L 47 93 Z" fill="url(#goldGradient)" />
        </g>
        
        {/* Left side decorative bottom green line matching the physical stamp's layout */}
        <path d="M 15 152 L 360 152 M 360 152 L 340 166 H 15" fill="none" stroke="url(#greenGradient)" strokeWidth="3" strokeLinecap="round" />
        
        {/* Motto / Slogan in energetic bright green */}
        <text x="187" y="181" fontSize="9" fontWeight="800" fill="#34D399" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.1">
          TRANSMETTRE L'EVANGILE DE PUISSANCE
        </text>
        <text x="187" y="194" fontSize="9" fontWeight="800" fill="#34D399" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.1">
          ET DE VERITE AU MONDE ENTIER
        </text>
      </g>

      {/* VERTICAL SEPARATOR LINE */}
      <line x1="385" y1="20" x2="385" y2="200" stroke="#4B5563" strokeWidth="2.5" opacity="0.35" strokeLinecap="round" />

      {/* RIGHT PANEL: Mission, Mondial, Evangelico, Fondation */}
      <g id="right-panel" transform="translate(405, 10)">
        {/* "MISSION" in glowing indigo */}
        <text x="285" y="55" fontSize="48" fontWeight="800" fill="url(#blueGradient)" fontFamily="sans-serif" textAnchor="middle" letterSpacing="10">
          MISSION
        </text>
        
        {/* "MONDIAL - EVANGELICO" in glowing vibrant red */}
        <text x="285" y="112" fontSize="44" fontWeight="900" fill="url(#redGradient)" fontFamily="sans-serif" textAnchor="middle" letterSpacing="2.5">
          MONDIAL - EVANGELICO
        </text>
        
        {/* Gold divider */}
        <line x1="15" y1="135" x2="555" y2="135" stroke="url(#goldGradient)" strokeWidth="3.5" strokeLinecap="round" />
        
        {/* "FONDATION JOKEIRROCHER" in white and gold */}
        <text x="285" y="172" fontSize="28" fontWeight="700" fill="#FFFFFF" fontFamily="sans-serif" textAnchor="middle" letterSpacing="6">
          FONDATION <tspan fill="url(#goldGradient)">JOKEIRROCHER</tspan>
        </text>
      </g>

      {/* MINISTERIAL DECREE / LEGAL TEXT AT THE BOTTOM */}
      <g id="legal-bar" transform="translate(0, 210)">
        {/* Glowing border dark pill */}
        <rect x="15" y="0" width="970" height="26" rx="13" fill="#110B29" stroke="url(#goldGradient)" strokeWidth="1.5" opacity="0.9" />
        <text x="500" y="17" fontSize="11" fontWeight="700" fill="#E2E8F0" fontFamily="monospace" textAnchor="middle" letterSpacing="3.5">
          ARRÊTÉ MINISTÉRIEL N°354/MEMIS/DGAT/DAG/SDVA DU 19.05.2016
        </text>
      </g>
    </svg>
  );
}


