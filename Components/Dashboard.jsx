import { useEffect, useRef, useState } from "react";

export default function Dashboard() {
  const wrapRef = useRef(null);
  const [bars] = useState([60, 80, 45, 90, 65, 75, 55, 88]);

  useEffect(() => {
    const onMove = (e) => {
      if (!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      wrapRef.current.style.transform = `perspective(1000px) rotateY(${-8 + dx * 6}deg) rotateX(${4 - dy * 4}deg)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="hero-right">
      <div className="dashboard-wrapper" ref={wrapRef}>
        <div className="dashboard-glow" />
        <div className="dashboard-frame">
          {/* Topbar */}
          <div className="dash-topbar">
            <div className="dash-dots">
              <div className="dot" style={{ background: "#e8192c" }} />
              <div className="dot" style={{ background: "#f5a623" }} />
              <div className="dot" style={{ background: "#27c93f" }} />
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>
              Performance Overview
              <span className="live-badge"><span className="live-dot" />LIVE</span>
            </div>
            <div style={{ color: "var(--muted)", fontSize: 13 }}>⊞ ⊡ ✕</div>
          </div>

          <div className="dash-body">
            {/* Row 1 */}
            <div className="dash-row-3">
              <div className="dash-card">
                <div className="dash-card-header">Latency <span style={{ color: "var(--red)" }}>▼ 12%</span></div>
                <div className="metric-big">0.1<span style={{ fontSize: 16, color: "var(--muted)" }}>ms</span></div>
                <div className="metric-label">Response Time</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: "92%" }} /></div>
              </div>
              <div className="dash-card">
                <div className="dash-card-header">Efficiency <span style={{ color: "#27c93f" }}>▲ 47%</span></div>
                <div className="metric-big" style={{ color: "#27c93f" }}>+47<span style={{ fontSize: 16 }}>%</span></div>
                <div className="metric-label">Performance Boost</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: "47%", background: "linear-gradient(90deg,#1a6e2a,#27c93f)" }} /></div>
              </div>
              <div className="dash-card">
                <div className="dash-card-header">Reliability</div>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 34, lineHeight: 1, color: "#fff" }}>99.99<span style={{ fontSize: 16, color: "var(--muted)" }}>%</span></div>
                <div className="metric-label">Uptime SLA</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: "99.99%" }} /></div>
              </div>
            </div>

            {/* Chart */}
            <div className="dash-card">
              <div className="dash-card-header">System Performance <span>LAST 24H</span></div>
              <svg viewBox="0 0 400 80" preserveAspectRatio="none" style={{ width: "100%", height: 80 }}>
                <defs>
                  <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(232,25,44,0.3)" />
                    <stop offset="100%" stopColor="rgba(232,25,44,0)" />
                  </linearGradient>
                </defs>
                <polyline fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="4,3"
                  points="0,65 40,58 80,62 120,50 160,55 200,48 240,52 280,45 320,50 360,42 400,38" />
                <polygon fill="url(#rg)" points="0,75 0,55 40,42 80,50 120,32 160,38 200,25 240,30 280,18 320,25 360,12 400,8 400,75" />
                <polyline fill="none" stroke="var(--red)" strokeWidth="2.5"
                  points="0,55 40,42 80,50 120,32 160,38 200,25 240,30 280,18 320,25 360,12 400,8" />
              </svg>
            </div>

            {/* Row 3 */}
            <div className="dash-row-3">
              <div className="dash-card">
                <div className="dash-card-header">AI Insights</div>
                <div className="world-dots">
                  {[{ t: "20%", l: "25%", d: "0s" }, { t: "35%", l: "50%", d: "0.5s" }, { t: "25%", l: "72%", d: "1s" }, { t: "55%", l: "40%", d: "0.3s" }, { t: "40%", l: "80%", d: "0.8s" }].map((dot, i) => (
                    <div key={i} className="map-dot" style={{ top: dot.t, left: dot.l, animationDelay: dot.d }} />
                  ))}
                </div>
              </div>
              <div className="dash-card">
                <div className="dash-card-header">System Load</div>
                <div className="bars">
                  {bars.map((h, i) => (
                    <div key={i} className="bar" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="dash-card">
                <div className="dash-card-header">Total Load</div>
                <div className="donut-wrap">
                  <svg width="60" height="60" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                    <circle cx="32" cy="32" r="26" fill="none" stroke="var(--red)" strokeWidth="8"
                      strokeDasharray="146 163" strokeDashoffset="41" strokeLinecap="round" />
                  </svg>
                  <div>
                    <div className="donut-num">92%</div>
                    <div className="donut-lbl">Capacity</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}