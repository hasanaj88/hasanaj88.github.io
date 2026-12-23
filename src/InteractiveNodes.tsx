import { useId, useState } from "react";
import { Layers, Workflow, Database, ShieldCheck, ArrowUpRight, X } from "lucide-react";

const focusAreas = [
  { name: "Applications", title: "Applications", detail: "React · Java · TypeScript", icon: Layers, color: "var(--muted-blue, #779DB6)" },
  { name: "Backend", title: "Backend systems", detail: "REST APIs · Jakarta EE", icon: Workflow, color: "var(--sage-green, #A3B8AC)" },
  { name: "Data", title: "Data integrity", detail: "Oracle · PostgreSQL · SQL", icon: Database, color: "var(--muted-lavender, #B5B2D0)" },
  { name: "Security", title: "Security-minded development", detail: "Validation, access control & testing", icon: ShieldCheck, color: "var(--blue-silver, #CBDCE4)" },
] as const;

export default function InteractiveNodes() {
  const [active, setActive] = useState<number | null>(null);
  const panelId = useId();
  const selected = active === null ? null : focusAreas[active];

  return (
    <aside className="serene-focus" aria-label="Explore my development focus"
      onKeyDown={event => {
        if (event.key === "Escape" && active !== null) {
          const button = event.currentTarget.querySelector<HTMLButtonElement>(`[data-focus-index="${active}"]`);
          setActive(null);
          button?.focus();
        }
      }}>
      <style>{`
        .serene-focus {
          position:relative; z-index:1; min-width:0; min-height:430px;
          color:var(--ink); isolation:isolate;
        }
        .serene-focus-header {position:absolute; top:7%; left:3%; max-width:72%}
        .serene-focus-header h2 {font-size:16px; font-weight:650; letter-spacing:-.025em}
        .serene-focus-header p {font-size:12px; color:var(--muted); margin-top:4px}
        .serene-focus-track {
          position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:-1;
        }
        .serene-focus-list {list-style:none; margin:0; padding:0}
        .serene-focus-item {position:absolute; transform:translate(-50%,-50%); z-index:1}
        .serene-focus-item:nth-child(1){left:14%;top:84%}
        .serene-focus-item:nth-child(2){left:35%;top:64%}
        .serene-focus-item:nth-child(3){left:59%;top:44%}
        .serene-focus-item:nth-child(4){left:82%;top:22%}
        .serene-focus-button {
          background:none; border:0; padding:0; color:var(--ink);
          display:flex; flex-direction:column; align-items:center; gap:7px;
          min-width:78px; white-space:nowrap; font-size:12px; font-weight:650;
          text-shadow:0 0 12px var(--bg);
        }
        .serene-focus-dot {
          width:47px; height:47px; border-radius:50%;
          display:grid; place-items:center;
          background:color-mix(in srgb,var(--bg) 87%,var(--node-tone));
          border:1px solid var(--node-tone); color:var(--ink);
          box-shadow:0 0 0 5px color-mix(in srgb,var(--node-tone) 17%,transparent),0 0 17px color-mix(in srgb,var(--node-tone) 55%,transparent);
          transition:transform .22s ease,box-shadow .22s ease;
        }
        .serene-focus-label {
          background:color-mix(in srgb,var(--bg) 85%,transparent);
          border-radius:999px; padding:3px 8px;
        }
        .serene-focus-button:hover .serene-focus-dot,
        .serene-focus-button[aria-expanded=true] .serene-focus-dot {
          transform:scale(1.12);
          box-shadow:0 0 0 7px color-mix(in srgb,var(--node-tone) 25%,transparent),0 0 23px var(--node-tone);
        }
        .serene-focus-button:focus-visible {outline:2px solid var(--accent);outline-offset:6px;border-radius:20px}
        .serene-focus-detail {
          position:absolute; top:22%; left:3%; width:min(56%,280px);
          padding:16px 18px; border-radius:20px 9px 20px 9px;
          background:color-mix(in srgb,var(--panel) 89%,transparent);
          border:1px solid var(--node-tone,var(--line)); box-shadow:var(--shadow);
          backdrop-filter:blur(6px);
          z-index:3;
        }
        .serene-focus-detail[hidden]{display:none}
        .serene-focus-detail h3 {font-size:16px;line-height:1.3;font-weight:700;padding-right:24px}
        .serene-focus-detail p {font-size:13px;line-height:1.6;color:var(--muted);margin:7px 0 10px}
        .serene-focus-detail a {display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:650;color:var(--accent-text)}
        .serene-focus-close {position:absolute;right:8px;top:8px;width:28px;height:28px;border:0;background:transparent;color:var(--ink);display:grid;place-items:center;border-radius:50%}
        @media(max-width:1000px) and (min-width:761px){
          .serene-focus{min-height:400px}
          .serene-focus-detail{width:65%;top:24%}
          .serene-focus-item:nth-child(4){left:80%}
        }
        @media(max-width:760px){
          .serene-focus{min-height:0;padding:20px 0}
          .serene-focus-header{position:static;max-width:none;margin-bottom:20px}
          .serene-focus-track{display:none}
          .serene-focus-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 12px}
          .serene-focus-item{position:static;transform:none;display:flex;justify-content:center}
          .serene-focus-detail{position:relative;left:auto;top:auto;width:100%;margin-top:22px}
        }
        @media(prefers-reduced-motion:reduce){.serene-focus-dot{transition:none!important}}
      `}</style>

      <div className="serene-focus-header">
        <h2>My development focus</h2>
        <p>Select a point to explore.</p>
      </div>

      <svg className="serene-focus-track" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M14 79 Q23 74 35 59 T59 39 T82 17" fill="none"
          stroke="var(--muted-blue, #779DB6)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" opacity=".7"/>
      </svg>

      <ul className="serene-focus-list">
        {focusAreas.map((area, index) => {
          const Icon = area.icon;
          return (
            <li className="serene-focus-item" key={area.name}>
              <button type="button" className="serene-focus-button" data-focus-index={index}
                style={{"--node-tone":area.color} as React.CSSProperties}
                aria-expanded={active === index} aria-controls={panelId}
                onClick={() => setActive(active === index ? null : index)}>
                <span className="serene-focus-dot"><Icon size={21} aria-hidden="true"/></span>
                <span className="serene-focus-label">{area.name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div id={panelId} className="serene-focus-detail" hidden={selected === null}
        aria-live="polite" style={selected ? {"--node-tone":selected.color} as React.CSSProperties : undefined}>
        {selected && <>
          <button type="button" className="serene-focus-close" aria-label="Close details"
            onClick={event => {
              const aside = event.currentTarget.closest("aside");
              const button = aside?.querySelector<HTMLButtonElement>(`[data-focus-index="${active}"]`);
              setActive(null);
              button?.focus();
            }}><X size={16}/></button>
          <h3>{selected.title}</h3>
          <p>{selected.detail}</p>
          <a href="#/skills">Explore skills <ArrowUpRight size={13} aria-hidden="true"/></a>
        </>}
      </div>
    </aside>
  );
}
