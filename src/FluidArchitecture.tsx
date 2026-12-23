import { useId } from "react";

/** Decorative, non-interactive architectural glass ribbons. */
export default function FluidArchitecture() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = (name: string) => `url(#${id}-${name})`;
  return (
    <div className="serene-architecture" aria-hidden="true">
      <style>{`
        .serene-architecture {
          position:absolute; inset:-12% -9% -9% 28%;
          z-index:-1; pointer-events:none; overflow:hidden;
          opacity:.73;
          --glass-dark:#203143; --glass-mid:#779DB6;
          --glass-light:#F4F7F8; --glass-tint:#CBDCE4;
          --glass-sage:#A3B8AC; --glass-lavender:#B5B2D0;
          mask-image:linear-gradient(90deg,transparent 0%,#000 28%,#000 85%,transparent 100%);
        }
        .serene-architecture svg {width:100%;height:100%;display:block;overflow:visible}
        .serene-architecture .glass-drift-a {
          transform-origin:72% 54%; animation:glassDriftA 32s ease-in-out infinite;
        }
        .serene-architecture .glass-drift-b {
          transform-origin:60% 48%; animation:glassDriftB 39s ease-in-out infinite;
        }
        .serene-architecture .glass-glow {
          animation:glassGlow 9s ease-in-out infinite;
        }
        .serene-architecture .glass-flow {
          stroke-dasharray:60 1400; animation:glassFlow 16s linear infinite;
        }
        .hero-copy,.hero-visual {z-index:1}
        :root[data-theme=dark] .serene-architecture {opacity:.95}
        @keyframes glassDriftA {
          0%,100%{transform:translate(0,0) rotate(0deg)}
          50%{transform:translate(5px,-10px) rotate(1.6deg)}
        }
        @keyframes glassDriftB {
          0%,100%{transform:translate(0,0) rotate(0deg)}
          50%{transform:translate(-6px,8px) rotate(-1.3deg)}
        }
        @keyframes glassGlow {0%,100%{opacity:.35}50%{opacity:1}}
        @keyframes glassFlow {from{stroke-dashoffset:250}to{stroke-dashoffset:-1210}}
        @media(max-width:760px){
          .serene-architecture{inset:35% -9% -5% -9%;opacity:.53}
          :root[data-theme=dark] .serene-architecture{opacity:.76}
        }
        @media(prefers-reduced-motion:reduce){
          .serene-architecture *{animation:none!important}
        }
      `}</style>
      <svg viewBox="0 0 900 650" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id={id+"-glass"} x1="0%" y1="5%" x2="95%" y2="90%">
            <stop offset="0" stopColor="var(--glass-dark)" stopOpacity=".10"/>
            <stop offset=".19" stopColor="var(--glass-tint)" stopOpacity=".78"/>
            <stop offset=".36" stopColor="var(--glass-light)" stopOpacity=".92"/>
            <stop offset=".43" stopColor="var(--glass-mid)" stopOpacity=".36"/>
            <stop offset=".57" stopColor="var(--glass-dark)" stopOpacity=".54"/>
            <stop offset=".72" stopColor="var(--glass-sage)" stopOpacity=".65"/>
            <stop offset=".86" stopColor="var(--glass-light)" stopOpacity=".92"/>
            <stop offset="1" stopColor="var(--glass-tint)" stopOpacity=".22"/>
          </linearGradient>
          <linearGradient id={id+"-glass2"} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0" stopColor="var(--glass-lavender)" stopOpacity=".14"/>
            <stop offset=".21" stopColor="var(--glass-mid)" stopOpacity=".78"/>
            <stop offset=".39" stopColor="var(--glass-light)" stopOpacity=".9"/>
            <stop offset=".49" stopColor="var(--glass-tint)" stopOpacity=".25"/>
            <stop offset=".68" stopColor="var(--glass-dark)" stopOpacity=".6"/>
            <stop offset=".8" stopColor="var(--glass-sage)" stopOpacity=".8"/>
            <stop offset="1" stopColor="var(--glass-light)" stopOpacity=".8"/>
          </linearGradient>
          <linearGradient id={id+"-edge"} x1="0%" y1="80%" x2="100%" y2="20%">
            <stop stopColor="var(--glass-mid)" stopOpacity="0"/>
            <stop offset=".32" stopColor="var(--glass-light)" stopOpacity=".9"/>
            <stop offset=".62" stopColor="var(--glass-tint)" stopOpacity=".8"/>
            <stop offset="1" stopColor="var(--glass-light)" stopOpacity=".95"/>
          </linearGradient>
          <pattern id={id+"-grid"} width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke="var(--glass-mid)" strokeOpacity=".23" strokeWidth="1"/>
          </pattern>
          <radialGradient id={id+"-node"}>
            <stop stopColor="var(--glass-light)"/>
            <stop offset=".24" stopColor="var(--glass-tint)" stopOpacity=".8"/>
            <stop offset="1" stopColor="var(--glass-mid)" stopOpacity="0"/>
          </radialGradient>
          <filter id={id+"-soft"} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6"/>
          </filter>
        </defs>

        <rect x="180" y="25" width="710" height="610" fill={ref("grid")} opacity=".5"/>
        <g className="glass-drift-b">
          <path d="M-40 220 C170 10 306 453 530 306 C710 185 754 185 965 365 L965 420 C736 228 687 263 548 357 C290 534 166 72 -40 273 Z"
            fill={ref("glass2")} stroke={ref("edge")} strokeWidth="1.4"/>
          <path d="M-40 245 C170 39 300 490 540 331 C710 217 758 212 965 390"
            fill="none" stroke="var(--glass-light)" strokeOpacity=".65" strokeWidth="3"/>
          <path d="M-40 245 C170 39 300 490 540 331 C710 217 758 212 965 390"
            fill="none" stroke={ref("edge")} strokeWidth="7" filter={ref("soft")}/>
          <path d="M5 555 C220 672 332 230 566 310 C722 370 752 502 960 460 L960 511 C743 555 680 406 546 362 C350 298 215 719 5 601 Z"
            fill={ref("glass")} stroke={ref("edge")} strokeWidth="1.5"/>
        </g>
        <g className="glass-drift-a">
          <path d="M65 690 C325 569 398 476 489 246 C570 40 713 35 815 -70 L897 -70 C792 78 634 98 549 277 C442 520 340 633 165 690 Z"
            fill="var(--glass-dark)" opacity=".14" filter={ref("soft")}/>
          <path d="M65 690 C325 569 398 476 489 246 C570 40 713 35 815 -70 L897 -70 C792 78 634 98 549 277 C442 520 340 633 165 690 Z"
            fill={ref("glass")} stroke={ref("edge")} strokeWidth="2"/>
          <path d="M91 690 C330 579 415 494 510 255 C600 47 740 45 844 -70"
            fill="none" stroke="var(--glass-light)" strokeOpacity=".66" strokeWidth="4" filter={ref("soft")}/>
          <path d="M91 690 C330 579 415 494 510 255 C600 47 740 45 844 -70"
            fill="none" stroke={ref("edge")} strokeWidth="1.6"/>
          <path d="M91 690 C330 579 415 494 510 255 C600 47 740 45 844 -70"
            fill="none" stroke="var(--glass-light)" strokeWidth="3" className="glass-flow"/>
          <path d="M146 690 C349 617 438 499 538 269 C625 90 775 65 883 -70"
            fill="none" stroke="var(--glass-tint)" strokeOpacity=".8" strokeWidth="1.2"/>
          {[[365,505],[514,247],[647,92]].map(([cx,cy], i) => (
            <g key={i} className="glass-glow" style={{animationDelay:`${i*-2}s`}}>
              <circle cx={cx} cy={cy} r="19" fill={ref("node")}/>
              <circle cx={cx} cy={cy} r="3" fill="var(--glass-light)"/>
            </g>
          ))}
        </g>
        <g fill="none" stroke="var(--glass-mid)" strokeWidth=".7" opacity=".36">
          {Array.from({length:8},(_,i)=><path key={i} d={`M${595+i*12} 515 Q${650+i*12} 474 ${700+i*12} 520 T${805+i*12} 548`}/>)}
          {Array.from({length:8},(_,i)=><path key={i} d={`M${598+i*15} 515 L${690+i*14} 567`}/>)}
        </g>
      </svg>
    </div>
  );
}
