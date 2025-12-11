// src/components/SettingsScreen.jsx

export default function SettingsScreen({
  players,
  settings,
  onPlayersChange,
  onSettingsChange,
  onClose,
}) {
  const handlePlayerChange = (id, field, value) => {
    const updated = players.map((p) =>
      p.id === id ? { ...p, [field]: value } : p
    );
    onPlayersChange(updated);
  };

  const handleStartingLifeChange = (value) => {
    const num = parseInt(value, 10) || 0;
    onSettingsChange({ ...settings, startingLife: num });
  };

  const handleGoveeToggle = () => {
    onSettingsChange({ ...settings, goveeEnabled: !settings.goveeEnabled });
  };

  return (
    <main className="settings-screen">
      <header className="settings-header">
        <div>
          <h1 className="app-title">Commander Lights</h1>
          <p className="app-subtitle">
            Configure players, starting life, and Govee integration.
          </p>
        </div>
        <div className="top-bar-actions">
          <button onClick={onClose}>Back to Game</button>
        </div>
      </header>

      {/* Players */}
      <section className="settings-section">
        <h2 className="settings-section-title">Players</h2>
        <div className="settings-players-grid">
          {players.map((p) => (
            <div className="settings-player-card" key={p.id}>
              <label className="settings-label">
                Name
                <input
                  type="text"
                  value={p.name}
                  onChange={(e) =>
                    handlePlayerChange(p.id, "name", e.target.value)
                  }
                />
              </label>

              <label className="settings-label">
                Color
                <input
                  type="color"
                  value={p.color}
                  onChange={(e) =>
                    handlePlayerChange(p.id, "color", e.target.value)
                  }
                />
              </label>

              <label className="settings-label">
                Orientation
                <select
                  value={p.orientation || "normal"}
                  onChange={(e) =>
                    handlePlayerChange(p.id, "orientation", e.target.value)
                  }
                >
                  <option value="normal">Normal</option>
                  <option value="rotated">Rotated 180°</option>
                </select>
              </label>

              <label className="settings-label">
                Background art URL (optional)
                <input
                  type="text"
                  value={p.artUrl || ""}
                  onChange={(e) =>
                    handlePlayerChange(p.id, "artUrl", e.target.value)
                  }
                  placeholder="Paste image URL for this player"
                />
              </label>
            </div>
          ))}
        </div>
      </section>

      {/* Game settings */}
      <section className="settings-section">
        <h2 className="settings-section-title">Game</h2>
        <div className="settings-row">
          <label className="settings-label">
            Starting life total
            <input
              type="number"
              min="1"
              max="100"
              value={settings.startingLife}
              onChange={(e) => handleStartingLifeChange(e.target.value)}
            />
          </label>
        </div>
      </section>

      {/* Govee Integration */}
      <section className="settings-section">
        <h2 className="settings-section-title">Govee Integration</h2>

        <div className="settings-row">
          <label className="settings-toggle">
            <input
              type="checkbox"
              checked={settings.goveeEnabled}
              onChange={handleGoveeToggle}
            />
            <span>Enable Govee lighting effects</span>
          </label>
        </div>

        <div className="settings-row">
          <label className="settings-label">
            Govee API Key
            <input
              type="text"
              value={settings.goveeApiKey || ""}
              onChange={(e) =>
                onSettingsChange({
                  ...settings,
                  goveeApiKey: e.target.value,
                })
              }
              placeholder="Your personal Govee API key"
            />
          </label>

          <label className="settings-label">
            Device ID (MAC)
            <input
              type="text"
              value={settings.goveeDeviceId || ""}
              onChange={(e) =>
                onSettingsChange({
                  ...settings,
                  goveeDeviceId: e.target.value,
                })
              }
              placeholder="e.g. 99:E5:A4:..."
            />
          </label>

          <label className="settings-label">
            Device Model
            <input
              type="text"
              value={settings.goveeDeviceModel || ""}
              onChange={(e) =>
                onSettingsChange({
                  ...settings,
                  goveeDeviceModel: e.target.value,
                })
              }
              placeholder="e.g. H619Z"
            />
          </label>
        </div>

        <button
  className="test-light-button"
  onClick={async () => {
    try {
      const res = await fetch("/.netlify/functions/govee-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "TEST",
          apiKey: settings.goveeApiKey,
          deviceId: settings.goveeDeviceId,
          model: settings.goveeDeviceModel,
        }),
      });

      if (res.ok) {
        alert("Lights test sent! They should turn BLUE briefly.");
      } else {
        alert("Failed to send test event. Check your API key and device info.");
      }
    } catch (err) {
      alert("Network error: cannot reach Govee function.");
    }
  }}
>
  Test Lights (Blue Flash)
</button>


        <p className="settings-help">
          Your API key and device info are used only from this browser to talk
          to your own Govee account.
        </p>
      </section>
    </main>
  );
}
