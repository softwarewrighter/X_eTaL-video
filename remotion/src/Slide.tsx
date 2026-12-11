import { AbsoluteFill } from "remotion";
import { theme, syntaxRules } from "./theme";
import { Scene } from "./types";

// An explainer slide in a story (remotion/src/Story.tsx): a heading and
// its items as cards, as a timeline, or as a flow of boxes. How far each
// item has come in is X_eTaL's stagger for this frame (reveal[j], 0 to
// 1); nothing here computes timing.
type SlideData = NonNullable<Scene["slide"]>;
type Props = {
  slide: SlideData;
  heading: string;
  brand?: string;
  show: number;
  reveal: number[];
  progress: number;
  rendered: Record<string, string>;
};


// X_eTaL's colors for rendered source (as Lesson.tsx).
const syntaxCss = syntaxRules();

export const Slide: React.FC<Props> = ({ slide, heading, brand, show, reveal, progress, rendered }) => {
  const r = (j: number) => reveal[j] ?? 1;
  // Shown a sentence at a time (slide.steps): the newest item shown is the marked one.
  const newest = slide.steps ? reveal.filter((x) => x >= 1).length - 1 : -1;
  const marked = (j: number) => (slide.steps ? j === newest : !!slide.items[j].mark);
  const enter = (j: number) => ({ opacity: r(j) * show, transform: `translateY(${36 * (1 - r(j))}px)` });
  const code = (it: SlideData["items"][number]) =>
    it.xtl !== undefined ? (
      <div className="xtl" style={{ fontFamily: theme.mono, fontSize: 26, color: theme.xtl, background: theme.bg, borderRadius: 8, padding: "10px 14px", marginTop: 14, whiteSpace: "pre" }} dangerouslySetInnerHTML={{ __html: rendered[it.xtl] ?? it.xtl }} />
    ) : it.code !== undefined ? (
      <div style={{ fontFamily: theme.mono, fontSize: 30, color: theme.code, marginTop: 10, whiteSpace: "pre" }}>{it.code}</div>
    ) : null;

  const xtl = (src: string, size: number) => <span className="xtl" style={{ fontFamily: theme.mono, fontSize: size, whiteSpace: "pre" }} dangerouslySetInnerHTML={{ __html: rendered[src] ?? src }} />;
  // A function as a box: its name and a socket for each argument it takes; the first
  // filled with arg (when given), the rest empty, each labeled with the type it takes.
  // The sockets sit where the arguments are written: the first `left` of them on the
  // name's left (the first nearest it), the rest on its right.
  const fnBox = (fn: string, slots: string[], arg: string | undefined, type: string | undefined, hot: boolean, left = 0) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
      <div style={{ background: theme.panel, borderTop: `6px solid ${theme.accent}`, border: `2px solid ${hot ? theme.hot : theme.rule}`, borderRadius: 14, padding: "16px 22px", display: "flex", alignItems: "center", gap: 18, boxShadow: `0 0 40px ${theme.glow}` }}>
        {[...slots.keys()].slice(0, left).reverse().concat([-1], [...slots.keys()].slice(left)).map((k) =>
          k === -1 ? (
            <div key="fn" style={{ color: theme.xtl, padding: "0 6px" }}>{xtl(fn, 40)}</div>
          ) : k === 0 && arg !== undefined ? (
            <div key={k} style={{ minWidth: 92, textAlign: "center", border: `3px solid ${theme.hot}`, background: theme.bg, borderRadius: 10, padding: "10px 16px" }}>{xtl(arg, 38)}</div>
          ) : (
            <div key={k} style={{ minWidth: 92, textAlign: "center", border: `3px dashed ${theme.rule}`, borderRadius: 10, padding: "12px 16px", color: theme.dim, fontFamily: theme.mono, fontSize: 28 }}>{slots[k]}</div>
          ),
        )}
      </div>
      {type ? <div style={{ color: theme.dim, fontFamily: theme.mono, fontSize: 26, paddingLeft: 8 }}>{type}</div> : null}
    </div>
  );

  // a table: its own column names (two columns: no third), rows closer when there are many
  const cols = slide.columns?.length === 2 ? "420px 1fr" : "220px 1fr 1fr", many = slide.items.length > 6;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 20% 0%, ${theme.tint} 0%, ${theme.bg} 60%)`,
        fontFamily: theme.text,
      }}
    >
      <style>{syntaxCss}</style>
      {/* A faint grid, as on drafting paper. */}
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(rgba(139,148,158,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(139,148,158,0.07) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: show,
        }}
      />
      <div style={{ position: "absolute", left: 120, top: 90, right: 120, opacity: show }}>
        {brand ? <div style={{ color: theme.accent, fontSize: 28, fontWeight: 700, letterSpacing: 1.5 }}>{brand}</div> : null}
        <div style={{ color: theme.ink, fontSize: 76, fontWeight: 700, marginTop: 6, transform: `translateX(${-40 * (1 - show)}px)` }}>{heading}</div>
        <div style={{ width: 160 * show, height: 6, borderRadius: 3, background: theme.accent, marginTop: 18 }} />
      </div>

      {slide.type === "points" ? (
        <div style={{ position: "absolute", left: 120, right: 120, top: 330, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          {slide.items.map((it, j) => (
            <div
              key={j}
              style={{
                ...enter(j),
                background: theme.panel,
                borderLeft: `6px solid ${marked(j) ? theme.hot : theme.accent}`,
                borderRadius: 10,
                padding: "22px 28px",
                boxShadow: `0 0 40px ${theme.glow}`,
                gridColumn: slide.items.length % 2 === 1 && j === slide.items.length - 1 ? "1 / span 2" : undefined,
              }}
            >
              <div style={{ color: theme.ink, fontSize: 40, fontWeight: 700 }}>{it.text}</div>
              {it.sub ? <div style={{ color: theme.dim, fontSize: 28, marginTop: 8 }}>{it.sub}</div> : null}
              {code(it)}
            </div>
          ))}
        </div>
      ) : null}

      {slide.type === "timeline" ? (
        <div style={{ position: "absolute", left: 120, right: 120, top: 380, height: 520 }}>
          {/* The line, drawn across over the scene. */}
          <div style={{ position: "absolute", left: 0, top: 150, height: 6, borderRadius: 3, width: `${100 * progress}%`, background: theme.accent, opacity: show }} />
          {slide.items.map((it, j) => {
            const x = (j + 0.5) / slide.items.length;
            return (
              <div key={j} style={{ ...enter(j), position: "absolute", left: `${100 * x}%`, top: 0, width: 230, marginLeft: -115, textAlign: "center" }}>
                <div style={{ color: marked(j) ? theme.hot : theme.accent, fontSize: marked(j) ? 52 : 44, fontWeight: 700, height: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{it.year}</div>
                <div style={{ margin: "30px auto 0", width: marked(j) ? 36 : 26, height: marked(j) ? 36 : 26, borderRadius: 18, background: marked(j) ? theme.hot : theme.accent, boxShadow: `0 0 24px ${marked(j) ? "rgba(255,255,255,0.6)" : theme.glow}`, transform: `translateY(${marked(j) ? -5 : 0}px)` }} />
                <div style={{ color: theme.ink, fontSize: 30, fontWeight: 700, marginTop: 34, lineHeight: 1.2 }}>{it.text}</div>
                {it.sub ? <div style={{ color: theme.dim, fontSize: 24, marginTop: 10, lineHeight: 1.3 }}>{it.sub}</div> : null}
              </div>
            );
          })}
        </div>
      ) : null}

      {slide.type === "flow" ? (
        <div style={{ position: "absolute", left: 100, right: 100, top: 360, display: "flex", alignItems: "stretch", gap: 0 }}>
          {slide.items.map((it, j) => (
            <div key={j} style={{ display: "flex", alignItems: "center", flex: `${it.xtl ? 1.5 : 1} 1 0` }}>
              {j > 0 ? <div style={{ ...enter(j), color: theme.accent, fontSize: 64, fontWeight: 700, padding: "0 18px" }}>{"→"}</div> : null}
              <div style={{ ...enter(j), flex: 1, alignSelf: "stretch", background: theme.panel, border: `2px solid ${marked(j) ? theme.hot : theme.rule}`, borderTop: `6px solid ${theme.accent}`, borderRadius: 12, padding: "24px 26px", boxShadow: `0 0 40px ${theme.glow}` }}>
                <div style={{ color: theme.ink, fontSize: 38, fontWeight: 700 }}>{it.text}</div>
                {it.sub ? <div style={{ color: theme.dim, fontSize: 26, marginTop: 10, lineHeight: 1.35 }}>{it.sub}</div> : null}
                {code(it)}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Currying drawn: each row a function taking one argument. The function is a box
          with a socket for each argument it still takes; the argument fills the first
          socket, and out comes a smaller box (one socket fewer: a function waiting) or,
          the last socket filled, a value. */}
      {slide.type === "curry" ? (
        <div style={{ position: "absolute", left: 120, right: 120, top: 300, display: "flex", flexDirection: "column", gap: 30 }}>
          {slide.items.map((it, j) => (
            <div key={j} style={{ ...enter(j), display: "flex", alignItems: "center", gap: 34 }}>
              <div style={{ width: 230, color: marked(j) ? theme.ink : theme.dim, fontSize: 34, fontWeight: 700 }}>{it.text}</div>
              {it.box ? fnBox(it.box.fn, it.box.slots, it.arg, it.type, marked(j), it.box.left) : null}
              {it.out ? <div style={{ color: theme.accent, fontSize: 64, fontWeight: 700 }}>{"⇒"}</div> : null}
              {it.out && it.out.fn !== undefined ? fnBox(it.out.fn, it.out.slots ?? [], undefined, it.out.type, marked(j), it.out.left) : null}
              {it.out && it.out.value !== undefined ? (
                <div style={{ fontFamily: theme.mono, fontSize: 48, color: theme.ink, background: theme.panel, border: `3px solid ${marked(j) ? theme.hot : theme.rule}`, borderRadius: 40, padding: "14px 34px" }}>{it.out.value}</div>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      {slide.type === "table" ? (
        <div style={{ position: "absolute", left: 120, right: 120, top: many ? 250 : 330, background: theme.panel, borderRadius: 12, padding: "18px 36px", boxShadow: `0 0 40px ${theme.glow}`, opacity: show }}>
          <div style={{ display: "grid", gridTemplateColumns: cols, columnGap: 36, color: theme.dim, fontSize: 24, fontWeight: 700, letterSpacing: 2, padding: "12px 0", borderBottom: `2px solid ${theme.rule}` }}>
            {(slide.columns ?? ["From", "Taken", "Not taken"]).map((c, k) => <div key={k}>{c.toUpperCase()}</div>)}
          </div>
          {slide.items.map((it, j) => (
            <div
              key={j}
              style={{
                ...enter(j),
                display: "grid",
                gridTemplateColumns: cols,
                columnGap: 36,
                alignItems: "baseline",
                padding: many ? "9px 0" : "22px 0",
                borderBottom: j < slide.items.length - 1 ? `1px solid ${theme.rule}` : undefined,
                borderLeft: `6px solid ${marked(j) ? theme.hot : "transparent"}`,
                paddingLeft: 14,
                marginLeft: -20,
              }}
            >
              <div style={{ color: theme.accent, fontSize: many ? 32 : 38, fontWeight: 700 }}>{it.text}</div>
              <div style={{ color: slide.columns ? theme.ink : "#7ee787", fontSize: many ? 30 : 32 }}>{it.sub}</div>
              {slide.columns?.length === 2 ? null : <div style={{ color: "#ff7b72", fontSize: 32 }}>{it.not}</div>}
            </div>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
