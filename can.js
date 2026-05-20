/* Dop Poetic — brushed-silver can component + variant data */

const T_VARIANTS = {
  sun: {
    key: "sun",
    name: "SUNWAVE",
    phase: "PERFORM",
    eyebrow: "MADE FOR DAYBREAK",
    line1: "Clarity at the beginning.",
    line2: "For the first hours of your work.",
    number: "01",
    roman: "I/III",
    caffeine: "60",
    ph: "7.0",
    accent: "#FF7A2A",
    accent2: "#FFD23F",
  },
  still: {
    key: "still",
    name: "STILLWAVE",
    phase: "FOCUS",
    eyebrow: "MADE FOR DEEP WORK",
    line1: "Precision in the middle.",
    line2: "For the deep work hours.",
    number: "02",
    roman: "II/III",
    caffeine: "75",
    ph: "7.0",
    accent: "#00DCDC",
    accent2: "#3BA0FF",
  },
  moon: {
    key: "moon",
    name: "MOONWAVE",
    phase: "RESTORE",
    eyebrow: "MADE FOR LATE HOURS",
    line1: "Recovery at the end.",
    line2: "A wind-down for high-stakes minds.",
    number: "03",
    roman: "III/III",
    caffeine: "0",
    ph: "7.0",
    accent: "#FF3FA6",
    accent2: "#A14CFF",
  },
};

function PullTabT({ lidW, lidH }) {
  const w = lidW * 0.48;
  const h = lidH * 0.32;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "26%",
        width: w,
        height: h,
        transform: "translateX(-50%)",
        zIndex: 4,
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 100 22" preserveAspectRatio="none" style={{ overflow: "visible", display: "block" }}>
        <defs>
          <linearGradient id="tabT1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#fafafa" />
            <stop offset="55%" stopColor="#a8a8a6" />
            <stop offset="100%" stopColor="#5a5a58" />
          </linearGradient>
          <linearGradient id="tabT2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#9a9a98" />
            <stop offset="100%" stopColor="#d4d4d2" />
          </linearGradient>
        </defs>
        <rect x="4" y="2" rx="9" ry="9" width="92" height="18" fill="url(#tabT1)" stroke="#2a2a28" strokeWidth="0.5" />
        <rect x="12" y="6" rx="6" ry="6" width="76" height="10" fill="url(#tabT2)" stroke="#2a2a28" strokeWidth="0.4" />
        <circle cx="50" cy="11" r="2.4" fill="#2c2c2a" stroke="#bbb" strokeWidth="0.4" />
        <circle cx="50" cy="11" r="0.9" fill="#0a0a0a" />
      </svg>
    </div>
  );
}

function CanTile({ variant = "sun", width = 240, tilt = -12, floating = false }) {
  const v = T_VARIANTS[variant];
  const W = width;
  const H = W * 2.55;
  const lidH = W * 0.16;
  const lidR = lidH / 2;

  const bodyGradient = `linear-gradient(90deg,
    #6c6c6a 0%, #8e8e8c 6%, #c4c4c2 18%, #e2e2e0 38%,
    #ededeb 50%, #e2e2e0 62%, #b4b4b2 82%, #8a8a88 94%, #5a5a58 100%)`;
  const lidGrad = `linear-gradient(180deg, #d0cfcc 0%, #aaa9a6 35%, #6c6c69 78%, #424240 100%)`;
  const topRimGrad = `linear-gradient(90deg, #0c0c0a 0%, #3a3a38 18%, #aaa9a5 50%, #3a3a38 82%, #0c0c0a 100%)`;
  const botGrad = `radial-gradient(ellipse at 50% 0%, #232220 0%, #050505 90%)`;
  const brushed = `repeating-linear-gradient(90deg,
    rgba(0,0,0,0.025) 0px, rgba(255,255,255,0.02) 1px,
    rgba(0,0,0,0.03) 2px, transparent 3px, transparent 4px)`;

  const ink = "#0a0a0a";

  return (
    <div
      className={`cant-shell${floating ? " floating" : ""}`}
      style={{ width: W, height: H, transform: `rotate(${tilt}deg)`, "--tilt": `${tilt}deg` }}
    >
      <div style={{ width: W, height: H, position: "relative" }}>
        {/* Floor shadow */}
        <div
          className="cant-shadow"
          style={{
            width: W * 1.5,
            height: W * 0.3,
            left: "50%",
            bottom: -W * 0.20,
            transform: "translateX(-50%)",
          }}
        />

        {/* Lid */}
        <div style={{
          position: "absolute",
          width: W * 0.94, height: lidH,
          left: W * 0.03, top: 0,
          background: lidGrad,
          borderRadius: "50%",
          overflow: "hidden",
          zIndex: 1,
          boxShadow: "inset 0 -3px 8px rgba(0,0,0,0.5), inset 0 2px 3px rgba(255,255,255,0.5)",
        }}>
          <div style={{
            position: "absolute", left: "12%", right: "20%", top: "44%",
            height: "1px", background: "rgba(0,0,0,0.5)", borderRadius: "50%", transform: "scaleY(2.2)",
          }} />
          <PullTabT lidW={W * 0.94} lidH={lidH} />
        </div>

        {/* Body */}
        <div style={{
          position: "absolute",
          top: lidR - 1, bottom: lidR - 1, left: 0, right: 0,
          background: bodyGradient,
          overflow: "hidden",
          zIndex: 2,
          boxShadow: "0 20px 60px rgba(0,0,0,0.65), 0 8px 24px rgba(0,0,0,0.4)",
        }}>
          {/* Brushed metal texture */}
          <div className="cant-brushed" style={{ backgroundImage: brushed }} />

          {/* Top rim */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: topRimGrad, zIndex: 3 }} />
          <div style={{
            position: "absolute", top: 3, left: 0, right: 0, height: W * 0.05,
            background: "linear-gradient(180deg, rgba(0,0,0,0.32), rgba(0,0,0,0))", zIndex: 2,
          }} />

          {/* Cylinder highlight */}
          <div style={{
            position: "absolute", left: "45%", width: "8%", top: 0, bottom: 0,
            background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.4) 30%, rgba(255,255,255,0.45) 70%, transparent)",
            filter: "blur(3px)", pointerEvents: "none", zIndex: 1,
          }} />

          {/* LABEL — segmented bands */}
          <div className="cant-label" style={{ color: ink, fontSize: W * 0.04 }}>
            {/* Band 1: Wordmark */}
            <div className="cant-band cant-band-top">
              <div className="cant-band-l">
                <div className="cant-word" style={{ fontSize: W * 0.13 }}>DOP POETIC.</div>
                <div className="cant-word-sub">{v.name}</div>
              </div>
              <div className="cant-band-r">
                <div>MADE FOR THE</div>
                <div>QUALITY OF YOUR</div>
                <div>THINKING</div>
              </div>
            </div>

            <div className="cant-hr" />

            {/* Band 2: info block */}
            <div className="cant-band">
              <div className="cant-band-l">
                <div>DRINK MORE</div>
                <div>INTENTIONALLY</div>
              </div>
              <div className="cant-band-r cant-band-r-tight">
                <div>NO. {v.roman}</div>
                <div>{v.eyebrow}</div>
              </div>
            </div>

            <div className="cant-hr" />

            {/* Band 3: specs */}
            <div className="cant-band">
              <div className="cant-band-l">
                <div>BREWED IN INDIA</div>
                <div>PH LEVEL {v.ph}</div>
                <div>250 ML &nbsp;/&nbsp; 8.4 OZ</div>
              </div>
              <div className="cant-band-r cant-band-r-tight">
                <div className="cant-rot">{v.caffeine === "0" ? "ZZZ" : v.caffeine + "MG"}</div>
              </div>
            </div>

            <div className="cant-hr" />

            {/* Band 4: neon dot */}
            <div className="cant-band cant-band-tall">
              <div
                className="cant-dot"
                style={{
                  background: v.accent,
                  width: W * 0.16,
                  height: W * 0.16,
                  boxShadow: `0 0 ${W * 0.06}px ${v.accent}88`,
                }}
              />
            </div>

            <div className="cant-hr" />

            {/* Band 5: big number */}
            <div className="cant-band cant-band-num">
              <div className="cant-big" style={{ fontSize: W * 0.5 }}>{v.number}</div>
            </div>
          </div>

          {/* Bottom rim */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: topRimGrad, zIndex: 3 }} />
        </div>

        {/* Bottom dome */}
        <div style={{
          position: "absolute",
          width: W * 0.94, height: lidH,
          left: W * 0.03, bottom: 0,
          background: botGrad,
          borderRadius: "50%",
          zIndex: 1,
          boxShadow: "inset 0 5px 10px rgba(0,0,0,0.6)",
        }} />
      </div>
    </div>
  );
}

window.CanTile = CanTile;
window.T_VARIANTS = T_VARIANTS;
