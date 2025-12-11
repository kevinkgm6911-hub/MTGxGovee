import { useState } from "react";
import PlayerPanel from "./PlayerPanel";
import EventLog from "./EventLog";

export default function GameScreen({
  players,
  events,
  onLifeChange,
  onCommanderDamageChange,
  onResetGame,
  onOpenSettings,
  onRollDice,
  goveeEnabled,
}) {
  const [activeView, setActiveView] = useState("board"); // "board" | "log"

  const isBoard = activeView === "board";
  const isLog = activeView === "log";

  return (
    <main className="game-screen">
      {/* Inner app column, centered on larger screens */}
      <div className="game-inner">
        {/* App-style top bar */}
        <header className="mobile-topbar">
          <div className="mobile-topbar-left">
            <span className="mobile-app-name">Commander Lights</span>
            <span className="mobile-app-subtitle">Life & table vibes</span>
          </div>
          <div className="mobile-topbar-right">
            <span className="integration-pill small">
              Govee
              <span className={goveeEnabled ? "pill-on" : "pill-off"}>
                {goveeEnabled ? "ON" : "OFF"}
              </span>
            </span>
          </div>
        </header>

        {/* Card-table frame */}
        <section className="board-frame">
          <section className="players-board" aria-label="Life totals">
            {players.map((p) => (
              <PlayerPanel
                key={p.id}
                player={p}
                players={players}
                onLifeChange={onLifeChange}
                onCommanderDamageChange={onCommanderDamageChange}
              />
            ))}
          </section>
        </section>
      </div>

      {/* Bottom nav – fixed, app-like */}
      <nav className="bottom-nav" aria-label="Main navigation">
        <button
          className={`bottom-nav-btn ${isBoard ? "active" : ""}`}
          onClick={() => setActiveView("board")}
        >
          <span className="bottom-nav-icon">🧮</span>
          <span className="bottom-nav-label">Board</span>
        </button>

        <button
          className={`bottom-nav-btn ${isLog ? "active" : ""}`}
          onClick={() => setActiveView("log")}
        >
          <span className="bottom-nav-icon">📜</span>
          <span className="bottom-nav-label">Log</span>
        </button>

        <button className="bottom-nav-btn" onClick={onRollDice}>
          <span className="bottom-nav-icon">🎲</span>
          <span className="bottom-nav-label">d20</span>
        </button>

        <button className="bottom-nav-btn" onClick={onResetGame}>
          <span className="bottom-nav-icon">⟲</span>
          <span className="bottom-nav-label">Reset</span>
        </button>

        <button className="bottom-nav-btn" onClick={onOpenSettings}>
          <span className="bottom-nav-icon">⚙️</span>
          <span className="bottom-nav-label">Settings</span>
        </button>
      </nav>

      {/* Log sheet overlay (slides up) */}
      {isLog && (
        <section className="log-sheet" aria-label="Game log">
          <div className="log-sheet-header">
            <span>Game Log</span>
            <button
              className="log-sheet-close"
              onClick={() => setActiveView("board")}
            >
              ✕
            </button>
          </div>
          <EventLog events={events} />
        </section>
      )}
    </main>
  );
}
