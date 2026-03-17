import { useState, useEffect, useRef } from "react";
import "./ApexLanding.css";

import Cursor from "./Components/Cursor";
import SpeedLines from "./Components/SpeedLines";
import Dashboard from "./Components/Dashboard";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    }, { threshold: 0.12 });

    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── Main Component ──────────────────────────────────────────────
export default function ApexLanding() {
  const [activeFilter, setActiveFilter] = useState("24H");
  useReveal();

  const features = [
    { icon: "⚡", title: "Real-Time Intelligence", desc: "Sub-millisecond AI inference with adaptive routing that responds to your system's needs before you do." },
    { icon: "🎯", title: "Instant Optimization", desc: "Automated performance tuning continuously analyzes and adjusts 10,000+ parameters in real-time." },
    { icon: "🛡️", title: "99.99% Uptime SLA", desc: "Multi-region redundancy with automatic failover ensures your applications never go dark." },
    { icon: "📊", title: "Deep Analytics", desc: "Granular telemetry across every layer of your stack with predictive anomaly detection and alerting." },
    { icon: "🔗", title: "Universal Integrations", desc: "Native connectors for 200+ tools — Kubernetes, Datadog, AWS, GCP, and your existing infrastructure." },
    { icon: "🚀", title: "Edge Deployment", desc: "Deploy AI inference at the edge across 150+ global PoPs for the lowest possible latency anywhere." },
  ];

  const metrics = [
    { icon: "⚡", title: "47% Faster Execution", sub: "AI-driven code optimization reduces execution overhead across all workloads.", width: "47%" },
    { icon: "🔄", title: "10× Faster Deployments", sub: "Zero-downtime rolling deployments with automated rollback in under 30 seconds.", width: "85%" },
    { icon: "💰", title: "68% Cost Reduction", sub: "Intelligent resource scaling eliminates waste and aligns compute with actual demand.", width: "68%" },
  ];

  const plans = [
    {
      badge: "Starter", name: "CORE", price: "49", period: "/mo",
      desc: "Perfect for small teams getting started with AI-powered performance optimization.",
      features: ["Up to 10M requests/mo", "5 integrations", "Real-time monitoring", "Email support", "2 team members"],
      btnClass: "btn btn-plan-outline", btnText: "Get Started", featured: false,
    },
    {
      badge: "Most Popular", name: "APEX PRO", price: "199", period: "/mo",
      desc: "For engineering teams that demand maximum performance and 99.99% reliability.",
      features: ["Unlimited requests", "200+ integrations", "AI optimization engine", "24/7 priority support", "20 team members", "Custom dashboards", "Edge deployment (150 PoPs)"],
      btnClass: "btn btn-plan-solid", btnText: "Launch Platform", featured: true,
    },
    {
      badge: "Enterprise", name: "ULTRA", price: null, period: null,
      desc: "Mission-critical infrastructure for organizations that cannot afford downtime.",
      features: ["Unlimited everything", "Dedicated infrastructure", "SLA guarantee", "White-glove onboarding", "Unlimited team members", "Custom AI models", "On-premise option"],
      btnClass: "btn btn-plan-outline", btnText: "Contact Sales", featured: false,
    },
  ];

  return (
    <>
    
      <div className="apex-root">
        <Cursor />

        {/* NAV */}
        <nav className="nav">
          <div className="logo">APE<span className="logo-x">X</span></div>
          <ul className="nav-links">
            {["Platform", "Features", "Solutions", "Pricing"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
          <div className="nav-actions">
            <button className="btn btn-ghost">Login</button>
            <button className="btn btn-red">Get Started →</button>
          </div>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="grid-overlay" />
          <SpeedLines />

          <div className="hero-left">
            <div className="eyebrow">AI-POWERED</div>
            <h1 className="hero-title">
              <span className="title-engineer">ENGINEER</span>
              <span className="title-the">THE</span>
              <span className="title-future">Future</span>
              <span className="title-perf">OF PERFORMANCE</span>
            </h1>
            <p className="hero-sub">Real-Time Intelligence. Instant Optimization. Maximum Impact.</p>
            <div className="hero-btns">
              <button className="btn btn-red-lg">Launch Platform →</button>
              <button className="btn btn-outline-lg">View Architecture ▶</button>
            </div>
          </div>

          <Dashboard />
        </section>

        {/* STATS BAR */}
        <div className="stats-bar">
          <svg width="32" height="32" viewBox="0 0 32 32">
            <polygon points="16,2 20,12 30,12 22,19 25,30 16,23 7,30 10,19 2,12 12,12" fill="var(--red)" opacity="0.8" />
          </svg>
          <div className="stats-divider" />
          {[
            { num: "01ms", label: "Response Time" },
            { num: "99.99%", label: "Reliability" },
            { num: "+47%", label: "Performance Boost", plus: true },
            { num: "24/7", label: "AI Monitoring" },
          ].map((s, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div className={`stat-item reveal reveal-d${i}`}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
              {i < 3 && <div className="stats-divider" />}
            </div>
          ))}
        </div>

        {/* FEATURES */}
        <section className="section" id="features">
          <div className="section-header reveal">
            <div className="section-eyebrow">Platform Capabilities</div>
            <h2 className="section-title">BUILT FOR ENGINEERS<br />WHO DEMAND MORE</h2>
            <p className="section-sub">Every feature engineered for extreme performance at any scale.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className={`feature-card reveal reveal-d${i % 3}`}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-arrow">→</div>
              </div>
            ))}
          </div>
        </section>

        {/* METRICS */}
        <section className="section metrics-bg" id="platform">
          <div className="metrics-grid">
            <div className="reveal">
              <div className="big-chart">
                <div className="big-chart-header">
                  <div className="big-chart-title">PERFORMANCE TRENDS</div>
                  <div className="chart-filters">
                    {["24H", "7D", "30D"].map(f => (
                      <button key={f} className={`chart-filter ${activeFilter === f ? "active" : ""}`} onClick={() => setActiveFilter(f)}>{f}</button>
                    ))}
                  </div>
                </div>
                <svg viewBox="0 0 500 180" preserveAspectRatio="none" style={{ width: "100%", height: 180 }}>
                  <defs>
                    <linearGradient id="brg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(232,25,44,0.4)" />
                      <stop offset="100%" stopColor="rgba(232,25,44,0)" />
                    </linearGradient>
                    <linearGradient id="bgg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(39,201,63,0.2)" />
                      <stop offset="100%" stopColor="rgba(39,201,63,0)" />
                    </linearGradient>
                  </defs>
                  {[45, 90, 135].map(y => <line key={y} x1="0" y1={y} x2="500" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />)}
                  <polygon fill="url(#bgg)" points="0,170 0,120 60,110 120,115 180,100 240,108 300,95 360,102 420,88 500,80 500,170" />
                  <polyline fill="none" stroke="#27c93f" strokeWidth="1.5" strokeOpacity="0.6" points="0,120 60,110 120,115 180,100 240,108 300,95 360,102 420,88 500,80" />
                  <polygon fill="url(#brg)" points="0,170 0,90 60,70 120,80 180,55 240,62 300,40 360,48 420,28 500,20 500,170" />
                  <polyline fill="none" stroke="var(--red)" strokeWidth="2.5" points="0,90 60,70 120,80 180,55 240,62 300,40 360,48 420,28 500,20" />
                  <circle cx="500" cy="20" r="5" fill="var(--red)" opacity="0.9" />
                  <circle cx="500" cy="20" r="10" fill="none" stroke="var(--red)" strokeWidth="1" opacity="0.4" />
                </svg>
                <div className="chart-legend">
                  <div className="legend-item"><div className="legend-dot" style={{ background: "var(--red)" }} /> Throughput (req/s)</div>
                  <div className="legend-item"><div className="legend-dot" style={{ background: "#27c93f" }} /> Success Rate</div>
                </div>
              </div>
            </div>

            <div className="reveal reveal-d1">
              <div className="section-eyebrow">Why Apex</div>
              <h2 className="section-title" style={{ textAlign: "left", fontSize: "clamp(36px,4vw,56px)" }}>NUMBERS THAT<br />SPEAK FOR<br />THEMSELVES</h2>
              <div className="metrics-list">
                {metrics.map((m, i) => (
                  <div key={i} className="metric-row">
                    <div className="metric-icon-wrap">{m.icon}</div>
                    <div>
                      <div className="metric-info-title">{m.title}</div>
                      <div className="metric-info-sub">{m.sub}</div>
                      <div className="metric-info-bar"><div className="metric-info-fill" style={{ width: m.width }} /></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="section" id="pricing">
          <div className="section-header reveal">
            <div className="section-eyebrow">Pricing</div>
            <h2 className="section-title">SIMPLE. TRANSPARENT.<br />POWERFUL.</h2>
            <p className="section-sub">Start free. Scale without limits.</p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan, i) => (
              <div key={i} className={`pricing-card reveal reveal-d${i} ${plan.featured ? "featured" : ""}`}>
                {plan.featured
                  ? <div className="plan-badge-featured">{plan.badge}</div>
                  : <div className="plan-badge">{plan.badge}</div>
                }
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">
                  {plan.price ? (
                    <>
                      <span className="price-currency">$</span>
                      <span className="price-num">{plan.price}</span>
                      <span className="price-period">{plan.period}</span>
                    </>
                  ) : (
                    <span className="price-num" style={{ fontSize: 40, lineHeight: 1.2 }}>Custom</span>
                  )}
                </div>
                <p className="plan-desc">{plan.desc}</p>
                <ul className="plan-features">
                  {plan.features.map((f, j) => (
                    <li key={j} className="plan-feature-item">
                      <span className="plan-check">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button className={plan.btnClass}>{plan.btnText}</button>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-bg" />
          <div className="cta-content reveal">
            <div className="section-eyebrow">Get Started Today</div>
            <h2 className="cta-title">READY TO ENGINEER<br /><span style={{ color: "var(--red)" }}>THE FUTURE?</span></h2>
            <p className="cta-sub">Join 10,000+ engineering teams already running on APEX. No credit card required.</p>
            <div className="cta-btns">
              <button className="btn btn-red-lg">Launch Platform →</button>
              <button className="btn btn-outline-lg">View Architecture ▶</button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-logo">APE<span>X</span></div>
          <div className="footer-links">
            {["Platform", "Features", "Pricing", "Docs", "Blog", "Careers"].map(l => (
              <a key={l} href="#">{l}</a>
            ))}
          </div>
          <div className="footer-copy">© 2026 APEX. All rights reserved.</div>
        </footer>
      </div>
    </>
  );
}
