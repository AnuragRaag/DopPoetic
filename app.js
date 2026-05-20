/* Dop Poetic — main app */

const { useState, useEffect } = React;
const CanTile = window.CanTile;
const V = window.T_VARIANTS;

const KEYS = ["sun", "still", "moon"];

function Topbar() {
  return (
    <header className="t-top">
      <div className="t-brand">
        <span className="dot" />
        DOP&nbsp;POETIC.
      </div>
      <nav className="t-nav">
        <a className="active">THE CAN</a>
        <a>THE WAVES</a>
        <a>FORMULATION</a>
        <a>JOURNAL</a>
        <a>STOCKISTS</a>
      </nav>
      <div className="t-cart">CART · 1 <b>₹199</b></div>
    </header>
  );
}

function HeroCan({ variant }) {
  return (
    <div className="t-hero-can">
      <CanTile variant={variant} width={260} tilt={-10} floating />
    </div>
  );
}

function Tiles() {
  return (
    <>
      <div className="t-tile t1"><CanTile variant="sun"   width={210} tilt={-14} /></div>
      <div className="t-tile t2"><CanTile variant="moon"  width={210} tilt={-14} /></div>
      <div className="t-tile t3"><CanTile variant="still" width={210} tilt={-14} /></div>
      <div className="t-tile t4"><CanTile variant="sun"   width={210} tilt={-14} /></div>
      <div className="t-tile t5"><CanTile variant="moon"  width={210} tilt={-14} /></div>
      <div className="t-tile t6"><CanTile variant="still" width={210} tilt={-14} /></div>
    </>
  );
}

function Hero({ variant }) {
  const v = V[variant];
  return (
    <section className="t-hero">
      <div className="t-left">
        <div className="t-eyebrow" style={{ "--accent": v.accent }}>
          NO. {v.roman} · {v.phase} · 250 ML
        </div>
        <h1 className="t-headline">
          Drink the<br />
          <em style={{ color: v.accent }}>quality</em><br />
          of your <span className="strike">caffeine</span><br />
          thinking.
        </h1>
        <p className="t-sub">
          {v.line1} {v.line2} Engineered for high performers — not for the energy aisle.
        </p>
        <div className="t-actions">
          <button className="t-btn">ADD TO CART <span className="price">₹199</span></button>
          <button className="t-btn ghost">SUBSCRIBE · ₹169</button>
        </div>
      </div>

      <div className="t-stage">
        <Tiles />
        <HeroCan variant={variant} />
      </div>

      <div className="t-right">
        <div className="t-spec-card" style={{ "--accent": v.accent }}>
          <div className="head">
            <div>
              <div>SPECIFICATION</div>
              <div style={{ marginTop: 6 }}>{v.name}</div>
            </div>
            <div className="num">{v.number}</div>
          </div>
          <div className="t-spec-row"><span className="k">NET</span><span className="v">250 ML / 8.4 OZ</span></div>
          <div className="t-spec-row">
            <span className="k">CAFFEINE</span>
            <span className="v">{v.caffeine === "0" ? "0 MG · CAFFEINE-FREE" : v.caffeine + " MG"}</span>
          </div>
          <div className="t-spec-row"><span className="k">SUGAR</span><span className="v">0 G</span></div>
          <div className="t-spec-row"><span className="k">PH LEVEL</span><span className="v">{v.ph}</span></div>
          <div className="t-spec-row"><span className="k">BREWED</span><span className="v">BANGALORE, INDIA</span></div>
          <div className="t-spec-row"><span className="k">PRICE</span><span className="v">₹199</span></div>
        </div>

        <div>
          <div className="t-quote">"{v.line1}"</div>
          <div className="t-quote-by">— DOP POETIC · {v.phase}</div>
        </div>
      </div>
    </section>
  );
}

function VariantSwitcher({ variant, setVariant }) {
  return (
    <section className="t-variants">
      {KEYS.map((k) => {
        const vv = V[k];
        const active = k === variant;
        return (
          <div
            key={k}
            className={`t-vcard${active ? " active" : ""}`}
            style={{ "--accent": vv.accent }}
            onClick={() => setVariant(k)}
          >
            <div className="t-vnum">{vv.number}</div>
            <div className="t-vcol">
              <div className="t-vname">{vv.name}</div>
              <div className="t-vphase">{vv.phase} · {vv.caffeine}MG CAFFEINE</div>
            </div>
            <span className="t-vdot" style={{ background: vv.accent, boxShadow: `0 0 12px ${vv.accent}` }} />
          </div>
        );
      })}
    </section>
  );
}

function Lineup() {
  return (
    <section className="t-lineup">
      <div className="t-lineup-head">
        <div>
          <div className="t-philo-l-eyebrow">THE THREE WAVES — 01 · 02 · 03</div>
          <h2 className="t-lineup-title">
            One philosophy. <em>Three states.</em>
          </h2>
        </div>
        <div className="t-lineup-sub">
          Engineered to the precise pharmacology of their hour. Drink the one that matches the mind you need.
        </div>
      </div>

      <div className="t-lineup-grid">
        {KEYS.map((k, i) => {
          const vv = V[k];
          const tilt = [-12, -10, -14][i];
          return (
            <div key={k} className="t-lineup-cell">
              <CanTile variant={k} width={210} tilt={tilt} />
              <div className="t-lineup-tag">
                <div className="t-lineup-name">{vv.name}</div>
                <div className="t-lineup-meta">FOR {vv.phase} · {vv.caffeine}MG</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="t-philo">
      <div className="t-philo-grid">
        <div>
          <div className="t-philo-l-eyebrow">PHILOSOPHY · DOP POETIC</div>
          <h2 className="t-philo-l-head">
            Performance<br />
            and <em>poetry</em><br />
            are not<br />
            opposites.
          </h2>
        </div>
        <div className="t-philo-r">
          <p>Dopamine, the brain's reward molecule, fires not only from sugar or caffeine — but from meaning, beauty, and resonance. The same neurotransmitter that lights up when we close a deal lights up when we read a perfect line.</p>
          <p>Dop Poetic was built on that observation. A beverage shouldn't just fuel the body — it should acknowledge the mind. The beverage is not the product. The mental state is the product.</p>
          <p>Sunwave to activate. Stillwave to focus. Moonwave to restore. Three formulations, one philosophy. For founders, traders, and builders who treat the quality of their thinking as a competitive advantage.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="t-foot">
      <div><b>DOP POETIC.</b> &nbsp; A MENTAL STATE BEVERAGE</div>
      <div>BANGALORE · MUMBAI · DELHI · HYDERABAD · PUNE</div>
      <div>EST. MMXXVI · DRINK INTENTIONALLY</div>
    </footer>
  );
}

function App() {
  const [variant, setVariant] = useState("sun");
  const v = V[variant];

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", v.accent);
  }, [v.accent]);

  return (
    <div className="tpage" style={{ "--accent": v.accent }}>
      <div className="t-serial-tl">DP/250ML/NO·{v.roman}</div>
      <div className="t-serial-tr">A MENTAL STATE BEVERAGE</div>
      <div className="t-serial-bl">BATCH 001 · LIMITED</div>
      <div className="t-serial-br">MADE IN INDIA · 2026</div>

      <Topbar />
      <Hero variant={variant} />
      <VariantSwitcher variant={variant} setVariant={setVariant} />
      <Lineup />
      <Philosophy />
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
