import { useState } from "react";

export default function PlayerPanel({
  player,
  players,
  onLifeChange,
  onCommanderDamageChange,
}) {
  const [showCommander, setShowCommander] = useState(false);
  const [pressTimer, setPressTimer] = useState(null);
  const [longPressFired, setLongPressFired] = useState(false);
  const [pendingDelta, setPendingDelta] = useState(0);

  const changeLife = (delta) => {
    onLifeChange(player.id, delta);
  };

  const changeCommanderDamage = (sourceId, delta) => {
    onCommanderDamageChange(player.id, sourceId, delta);
  };

  const opponents = players.filter((p) => p.id !== player.id);

  // Tap = ±1 life; hold ~400ms = ±5 life
  const handlePressStart = (delta) => (e) => {
    e.preventDefault();
    setPendingDelta(delta);
    const id = setTimeout(() => {
      changeLife(delta * 5);
      setLongPressFired(true);
    }, 400);
    setPressTimer(id);
  };

  const clearPress = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
  };

  const handlePressEnd = (delta) => (e) => {
    e.preventDefault();
    if (!longPressFired) {
      changeLife(delta);
    }
    clearPress();
    setLongPressFired(false);
    setPendingDelta(0);
  };

  const handlePressCancel = () => {
    clearPress();
    setLongPressFired(false);
    setPendingDelta(0);
  };

  const hasArt = !!player.artUrl;

  return (
    <div
      className={`player-card ${
        player.orientation === "rotated" ? "rotated" : ""
      }`}
      style={{ "--player-color": player.color }}
    >
      {hasArt && (
        <div
          className="player-card-art"
          style={{ backgroundImage: `url(${player.artUrl})` }}
        />
      )}

      <div className="player-card-content">
        {/* Top row: name + mini button */}
        <div className="player-card-top">
          <span className="player-card-name">{player.name}</span>
          <button
            className="player-card-mini-btn"
            onClick={() => setShowCommander((s) => !s)}
            aria-label="Toggle commander damage"
          >
            Cmdr
          </button>
        </div>

        {/* Plus / life / minus stack */}
        <button
          className="player-card-plus"
          onPointerDown={handlePressStart(+1)}
          onPointerUp={handlePressEnd(+1)}
          onPointerLeave={handlePressCancel}
          onPointerCancel={handlePressCancel}
          aria-label={`Increase life for ${player.name}`}
        >
          +
        </button>

        <div className="player-card-life">{player.life}</div>

        <button
          className="player-card-minus"
          onPointerDown={handlePressStart(-1)}
          onPointerUp={handlePressEnd(-1)}
          onPointerLeave={handlePressCancel}
          onPointerCancel={handlePressCancel}
          aria-label={`Decrease life for ${player.name}`}
        >
          −
        </button>

        {/* Commander damage collapsible */}
        {showCommander && (
          <div className="commander-damage-section">
            <div className="commander-damage-header">Commander damage</div>
            {opponents.map((op) => {
              const amount = player.commanderDamage?.[op.id] || 0;
              return (
                <div className="commander-damage-row" key={op.id}>
                  <span className="commander-source-name">{op.name}</span>
                  <span className="commander-damage-amount">{amount}</span>
                  <div className="commander-damage-buttons">
                    <button
                      onClick={() => changeCommanderDamage(op.id, +1)}
                      type="button"
                    >
                      +1
                    </button>
                    <button
                      onClick={() => changeCommanderDamage(op.id, -1)}
                      type="button"
                    >
                      −1
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
