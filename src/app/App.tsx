import { useCallback, useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router";
import {
  checkBackendHealth,
  type HealthState,
} from "../services/api/client.js";

function HomePage() {
  const [health, setHealth] = useState<HealthState | "checking">("checking");
  const [attempt, setAttempt] = useState(0);
  const refresh = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setHealth("checking");
    void checkBackendHealth(controller.signal).then((result) =>
      setHealth(result),
    );
    return () => controller.abort();
  }, [attempt]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Kidzoona Admin home">
          <span className="brand-mark" aria-hidden="true">
            K
          </span>
          <span>
            Kidzoona <span className="brand-subtitle">Admin</span>
          </span>
        </a>
        <span className="environment-label">Management platform</span>
      </header>
      <section className="welcome-panel" aria-labelledby="page-title">
        <div className="eyebrow">Central operations</div>
        <h1 id="page-title">A clearer view of your locations.</h1>
        <p className="intro-copy">
          The administration workspace foundation is ready. Staff workflows will
          appear here as their backend contracts are released.
        </p>
        <div
          className={`connection-status connection-${health}`}
          role="status"
          aria-live="polite"
        >
          <span className="status-dot" aria-hidden="true" />
          <span>
            {health === "checking"
              ? "Checking backend connection…"
              : health === "ready"
                ? "Backend is ready"
                : "Backend is unavailable"}
          </span>
          {health !== "checking" && (
            <button className="text-button" onClick={refresh}>
              Check again
            </button>
          )}
        </div>
        {health === "unavailable" && (
          <p className="status-help">
            Start the backend API and confirm its database configuration before
            retrying.
          </p>
        )}
      </section>
      <footer className="page-footer">
        <span>Kidzoona Admin</span>
        <span>Foundation build</span>
      </footer>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="page-shell">
      <h1>Page not found</h1>
      <p>
        <Link to="/">Return to the home page</Link>
      </p>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
