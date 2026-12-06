
"use client";

import { useState } from "react";

const initialFindings = [
  { id: 1, title: "Security headers review", severity: "Medium", status: "Open" },
  { id: 2, title: "HTTPS configuration review", severity: "Low", status: "Open" },
  { id: 3, title: "Access control review", severity: "High", status: "Open" }
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [findings, setFindings] = useState(initialFindings);

  const nav = [
    "Overview",
    "Website Scanner",
    "Code Scanner",
    "Findings",
    "Reports",
    "Assets",
    "Settings"
  ];

  function resolveFinding(id: number) {
    setFindings(items =>
      items.map(item =>
        item.id === id ? { ...item, status: "Resolved" } : item
      )
    );
  }

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <h2>🛡 SecureLens <span>AI</span></h2>
        <p className="muted">SECURITY WORKSPACE</p>

        {nav.map(item => (
          <button
            key={item}
            className={active === item ? "nav active" : "nav"}
            onClick={() => setActive(item)}
          >
            {item}
          </button>
        ))}

        <p className="sidebar-bottom">Defensive Security Platform</p>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="muted">SECURELENS AI / WORKSPACE</p>
            <h1>{active}</h1>
          </div>
          <span className="status">● Demo Workspace</span>
        </header>

        {active === "Overview" && (
          <>
            <h2>Security Overview</h2>
            <p className="muted">
              Your defensive security workspace at a glance.
            </p>

            <div className="cards">
              <article className="card">
                <p>Security Score</p>
                <h2>78/100</h2>
                <small>Sample demonstration score</small>
              </article>
              <article className="card">
                <p>Total Assets</p>
                <h2>03</h2>
                <small>Sample assets</small>
              </article>
              <article className="card">
                <p>Open Findings</p>
                <h2>{findings.filter(f => f.status === "Open").length}</h2>
                <small>Demo findings</small>
              </article>
            </div>

            <h2>Recent Findings</h2>
            <FindingList findings={findings} onResolve={resolveFinding} />
          </>
        )}

        {active === "Findings" && (
          <>
            <h2>Security Findings</h2>
            <FindingList findings={findings} onResolve={resolveFinding} />
          </>
        )}

        {active === "Website Scanner" && (
          <article className="card">
            <h2>Website Security Review</h2>
            <p>
              This preview does not connect to or scan any website.
              Real scanning is not enabled yet.
            </p>
            <p className="muted">
              Only assess websites you own or have explicit permission to test.
            </p>
          </article>
        )}

        {active === "Code Scanner" && (
          <article className="card">
            <h2>Code Scanner</h2>
            <p>Source-code analysis is not enabled in this demo.</p>
          </article>
        )}

        {active === "Reports" && (
          <article className="card">
            <h2>Reports</h2>
            <p>Report generation will be added in a future version.</p>
          </article>
        )}

        {active === "Assets" && (
          <article className="card">
            <h2>Assets</h2>
            <p>Demo assets: Website, Web Application, Repository.</p>
          </article>
        )}

        {active === "Settings" && (
          <article className="card">
            <h2>Workspace Settings</h2>
            <p>SecureLens AI demonstration workspace.</p>
          </article>
        )}

        <footer>
          SecureLens AI · Preview build · Demo data only
        </footer>
      </section>
    </main>
  );
}

function FindingList({
  findings,
  onResolve
}: {
  findings: typeof initialFindings;
  onResolve: (id: number) => void;
}) {
  return (
    <div className="card">
      {findings.map(item => (
        <div className="finding" key={item.id}>
          <div>
            <strong>{item.title}</strong>
            <p className="muted">
              {item.severity} severity · {item.status}
            </p>
          </div>
          {item.status === "Open" && (
            <button className="resolve" onClick={() => onResolve(item.id)}>
              Mark resolved
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
