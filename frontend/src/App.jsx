
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Dna, ArrowUpRight, Menu } from "lucide-react";
import "./App.css";
import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-icon"><Dna size={23} /></span>
        ProtInSight<span className="brand-dot">.</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/prediction">Prediction</NavLink>
        <NavLink to="/about">About Us</NavLink>
      </div>

      <NavLink to="/prediction" className="nav-cta">
        Explore model <ArrowUpRight size={16} />
      </NavLink>
    </nav>
  );
}

function Home() {
  return (
    <main>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            COMPUTATIONAL BIOLOGY × AI
          </div>

          <h1>
            Decode biology.<br />
            <span>Understand</span><br />
            protein production.
          </h1>

          <p className="hero-description">
            Explore how genomic features, mRNA abundance, and experimental
            conditions help machine learning predict ribosome-footprint
            abundance.
          </p>

          <div className="hero-actions">
            <NavLink to="/prediction" className="button-primary">
              Try a prediction <ArrowUpRight size={18} />
            </NavLink>
            <a href="#science" className="text-link">
              Discover the science ↓
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            An explainable machine-learning research prototype
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-center">
            <Dna size={92} strokeWidth={1.1} />
          </div>
          <div className="floating-card card-top">
            <span className="mini-dot green" />
            <div><strong style={{fontSize:"16px"}}>Genomics</strong><small style={{fontSize:"14px"}}>Sequence features</small></div>
          </div>
          <div className="floating-card card-left">
            <span className="mini-dot dark" />
            <div><strong style={{fontSize:"16px"}}>mRNA</strong><small style={{fontSize:"14px"}}>Expression data</small></div>
          </div>
          <div className="floating-card card-bottom">
            <span className="mini-dot green" />
            <div><strong style={{fontSize:"16px"}}>Conditions</strong><small style={{fontSize:"14px"}}>Experimental context</small></div>
          </div>
          <div className="visual-caption">BIOLOGICAL SIGNALS → MODEL INSIGHT</div>
        </div>
      </section>

      <section className="science-section" id="science">
        <div className="section-wrap">
          <div className="section-heading">
            <span className="eyebrow">THE BIOLOGY BEHIND THE MODEL</span>
            <h2>From genetic code<br />to biological function.</h2>
            <p>
              Protein synthesis connects the information stored in DNA to
              the molecules that perform essential cellular functions.
            </p>
          </div>

          <div className="science-grid">
            <article className="science-card">
              <span className="card-number">01 / GENOMICS</span>
              <Dna size={29} />
              <h3>DNA holds the blueprint.</h3>
              <p>
                Gene features such as length and GC content provide
                information about the coding sequence.
              </p>
            </article>

            <article className="science-card featured-card">
              <span className="card-number">02 / TRANSCRIPTION</span>
              <span className="science-symbol">↗</span>
              <h3>mRNA carries the message.</h3>
              <p>
                Transcription produces RNA from DNA. mRNA abundance can
                provide a useful signal for downstream protein synthesis.
              </p>
            </article>

            <article className="science-card">
              <span className="card-number">03 / TRANSLATION</span>
              <span className="science-symbol">◎</span>
              <h3>Ribosomes translate.</h3>
              <p>
                Ribosomes read mRNA to synthesize proteins. Ribosome
                profiling provides a measurement related to translation.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="facts-section">
        <div className="section-wrap facts-layout">
          <div className="fact-desc">
            <span className="eyebrow">DID YOU KNOW?</span>
            <h2>One biological system.<br />Many interacting signals.</h2>
            <p>Protein production is a complex biological process influenced by multiple 
              interacting signals, from gene structure and mRNA abundance to environmental conditions. 
              Understanding how these factors work together is essential to predicting protein synthesis 
              more accurately and interpreting the biological mechanisms behind it.</p>
          </div>
          <div className="fact-list">
            <article>
              <span>01</span>
              <div><h3>DNA → RNA → Protein</h3>
                <p>The central dogma describes the major flow of biological information.</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div><h3>More mRNA isn't the whole story</h3>
                <p>Translation and protein degradation also influence protein abundance.</p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div><h3>Context matters</h3>
                <p>Environmental and experimental conditions can influence gene expression and translation.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="closing-section section-wrap">
        <span className="eyebrow">EXPLORE PROTINSIGHT</span>
        <h2>Turn biological data<br />into model-driven insight.</h2>
        <p>Explore the inputs, generate a prediction, and learn what the model uses.</p>
        <NavLink to="/prediction" className="button-primary">
          Go to prediction <ArrowUpRight size={18} />
        </NavLink>
      </section>
    </main>
  );
}


function Prediction() {
  const [form, setForm] = React.useState({
    gene_length: 900,
    gc_content: 0.52,
    mrna_abundance: 100,
    temperature_C: 30,
    heatshock_minutes: 0,
    construct: "control",
  });

  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          gene_length: Number(form.gene_length),
          gc_content: Number(form.gc_content),
          mrna_abundance: Number(form.mrna_abundance),
          temperature_C: Number(form.temperature_C),
          heatshock_minutes: Number(form.heatshock_minutes),
          construct: form.construct,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : JSON.stringify(data.detail || data)
        );
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message.includes("Failed to fetch")
          ? "Cannot reach the ProtInsight API. Make sure the FastAPI server is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "13px 15px",
    border: "1px solid #DDE3D2",
    borderRadius: "10px",
    background: "#FFFFFF",
    color: "#253221",
    fontSize: "15px",
    marginTop: "8px",
  };

  const labelStyle = {
    display: "block",
    color: "#46523D",
    fontSize: "14px",
    fontWeight: 600,
  };

  return (
    <main className="section-wrap placeholder-page">
      <span className="eyebrow">PROTINSIGHT / MODEL LAB</span>
      <h1>Prediction workspace<span>.</span></h1>
      <p>
        Enter gene features and experimental conditions to predict
        ribosome-footprint abundance using the trained model.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
          marginTop: "35px",
          padding: "28px",
          background: "#F0F1E5",
          border: "1px solid #E3E6D8",
          borderRadius: "20px",
        }}
      >
        <label style={labelStyle}>
          Gene length (bp)
          <input
            style={inputStyle}
            type="number"
            name="gene_length"
            min="1"
            step="1"
            value={form.gene_length}
            onChange={handleChange}
            required
          />
        </label>

        <label style={labelStyle}>
          GC content (0–1)
          <input
            style={inputStyle}
            type="number"
            name="gc_content"
            min="0"
            max="1"
            step="0.001"
            value={form.gc_content}
            onChange={handleChange}
            required
          />
        </label>

        <label style={labelStyle}>
          mRNA abundance
          <input
            style={inputStyle}
            type="number"
            name="mrna_abundance"
            min="0"
            step="any"
            value={form.mrna_abundance}
            onChange={handleChange}
            required
          />
        </label>

        <label style={labelStyle}>
          Temperature (°C)
          <input
            style={inputStyle}
            type="number"
            name="temperature_C"
            step="any"
            value={form.temperature_C}
            onChange={handleChange}
            required
          />
        </label>

        <label style={labelStyle}>
          Heat-shock duration (minutes)
          <input
            style={inputStyle}
            type="number"
            name="heatshock_minutes"
            min="0"
            step="any"
            value={form.heatshock_minutes}
            onChange={handleChange}
            required
          />
        </label>

       
<label style={labelStyle}>
  Experimental construct
  <select
    style={inputStyle}
    name="construct"
    value={form.construct}
    onChange={handleChange}
    required
  >
    <option value="control">Control</option>
    <option value="pBAD">pBAD</option>
    <option value="sigma32I54N">Sigma32 I54N</option>
    <option value="sigma32WT">Sigma32 WT</option>
  </select>
</label>


        <div style={{ gridColumn: "1 / -1" }}>
          <button
            type="submit"
            disabled={loading}
            className="button-primary"
            style={{ border: 0, cursor: loading ? "wait" : "pointer" }}
          >
            {loading ? "Predicting..." : "Generate prediction"}
          </button>
        </div>
      </form>

      {error && (
        <div
          role="alert"
          style={{
            marginTop: "24px",
            padding: "18px",
            background: "#FCE8E6",
            color: "#8A2424",
            borderRadius: "12px",
          }}
        >
          <strong>Prediction failed</strong>
          <p>{error}</p>
        </div>
      )}

      {result && (
        <section
          aria-live="polite"
          style={{
            marginTop: "30px",
            padding: "28px",
            background: "#DBF4A7",
            borderRadius: "20px",
          }}
        >
          <span className="eyebrow">MODEL OUTPUT</span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", margin: "18px 0" }}>
            {Number(result.predicted_footprint_abundance).toLocaleString(
              undefined,
              { maximumFractionDigits: 4 }
            )}
          </h2>
          <p>Predicted ribosome-footprint abundance</p>
          <p>
            <strong>Log-scale output:</strong>{" "}
            {result.predicted_log_abundance}
          </p>
          <p style={{ fontSize: "13px", lineHeight: 1.7 }}>
            {result.note}
          </p>
        </section>
      )}
    </main>
  );
}


function About() {
  return (
    <main className="placeholder-page section-wrap">
      <span className="eyebrow">THE PROJECT</span>
      <h1>Biology meets explainable AI<span>.</span></h1>
      <p>
        ProtInsight is a research prototype exploring how multiple
        biological and experimental signals can be combined to predict
        ribosome-footprint abundance (eventually protein abundance).
      </p>
      <div className="notice-card">
        <Dna size={28} />
        <div>
          <h3>Built around a multi-branch model</h3>
          <p>Genomics, transcriptomics, and experimental conditions are processed separately before feature fusion.</p>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <footer className="footer">
          <NavLink to="/" className="brand">
            <Dna size={19} /> ProtInsight<span className="brand-dot">.</span>
          </NavLink>
          <p>Computational biology, explored responsibly.</p>
          <span>Research prototype · Not a clinical tool</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
