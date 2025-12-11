import { useState } from "react";
import GameScreen from "./components/GameScreen";
import SettingsScreen from "./components/SettingsScreen";
import { sendGameEventToLights } from "./lib/goveeClient";
import "./App.css";

const DEFAULT_STARTING_LIFE = 40;

const INITIAL_PLAYERS = [
  {
    id: 1,
    name: "Player 1",
    color: "#ef4444",
    life: DEFAULT_STARTING_LIFE,
    commanderDamage: {},
    orientation: "normal", // "normal" | "rotated"
    artUrl: "",
  },
  {
    id: 2,
    name: "Player 2",
    color: "#3b82f6",
    life: DEFAULT_STARTING_LIFE,
    commanderDamage: {},
    orientation: "rotated",
    artUrl: "",
  },
  {
    id: 3,
    name: "Player 3",
    color: "#22c55e",
    life: DEFAULT_STARTING_LIFE,
    commanderDamage: {},
    orientation: "normal",
    artUrl: "",
  },
  {
    id: 4,
    name: "Player 4",
    color: "#eab308",
    life: DEFAULT_STARTING_LIFE,
    commanderDamage: {},
    orientation: "rotated",
    artUrl: "",
  },
];

let eventId = 1;

function createEvent(text) {
  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return { id: eventId++, text, time };
}

function App() {
  const [players, setPlayers] = useState(INITIAL_PLAYERS);
  const [events, setEvents] = useState([]);
  const [activeScreen, setActiveScreen] = useState("game"); // "game" | "settings"

  const [settings, setSettings] = useState({
    startingLife: DEFAULT_STARTING_LIFE,
    goveeEnabled: false,
    goveeApiKey: "",
    goveeDeviceId: "",
    goveeDeviceModel: "",
  });

  const logEvent = (text) => {
    setEvents((prev) => [...prev, createEvent(text)]);
  };

  const handleLifeChange = (playerId, delta) => {
    setPlayers((prevPlayers) =>
      prevPlayers.map((p) =>
        p.id === playerId ? { ...p, life: p.life + delta } : p
      )
    );

    const player = players.find((p) => p.id === playerId);
    if (player) {
      const newLife = player.life + delta;
      const action = delta > 0 ? "gains" : "loses";
      const amount = Math.abs(delta);
      logEvent(`${player.name} ${action} ${amount} life (${newLife} total)`);

      if (settings.goveeEnabled) {
        const eventType =
          delta <= -10 ? "BIG_DAMAGE" : delta > 0 ? "LIFE_GAIN" : "SMALL_DAMAGE";

        sendGameEventToLights(eventType, player.color, {
          apiKey: settings.goveeApiKey,
          deviceId: settings.goveeDeviceId,
          model: settings.goveeDeviceModel,
        });
      }
    }
  };

  const handleCommanderDamageChange = (targetId, sourceId, delta) => {
    setPlayers((prevPlayers) =>
      prevPlayers.map((p) => {
        if (p.id !== targetId) return p;
        const prevAmount = p.commanderDamage?.[sourceId] || 0;
        const newAmount = Math.max(0, prevAmount + delta);
        return {
          ...p,
          commanderDamage: {
            ...p.commanderDamage,
            [sourceId]: newAmount,
          },
        };
      })
    );

    const target = players.find((p) => p.id === targetId);
    const source = players.find((p) => p.id === sourceId);
    if (target && source && delta !== 0) {
      const action = delta > 0 ? "takes" : "loses";
      const amount = Math.abs(delta);
      const total = (target.commanderDamage?.[sourceId] || 0) + delta;
      const safeTotal = Math.max(0, total);
      logEvent(
        `${target.name} ${action} ${amount} commander damage from ${source.name} (${safeTotal} total)`
      );
    }
  };

  const handleResetGame = () => {
    setPlayers((prevPlayers) =>
      prevPlayers.map((p) => ({
        ...p,
        life: settings.startingLife,
        commanderDamage: {},
      }))
    );
    logEvent(`Game reset. Life totals set to ${settings.startingLife}.`);
  };

  const handleRollDice = () => {
    const value = Math.floor(Math.random() * 20) + 1;
    logEvent(`Rolled a d20: ${value}`);
  };

  const handlePlayersChange = (updatedPlayers) => {
    setPlayers(updatedPlayers);
  };

  const handleSettingsChange = (updatedSettings) => {
    setSettings(updatedSettings);
  };

  return (
    <div className="app-root">
      {activeScreen === "settings" ? (
        <SettingsScreen
          players={players}
          settings={settings}
          onPlayersChange={handlePlayersChange}
          onSettingsChange={handleSettingsChange}
          onClose={() => setActiveScreen("game")}
        />
      ) : (
        <GameScreen
          players={players}
          events={events}
          onLifeChange={handleLifeChange}
          onCommanderDamageChange={handleCommanderDamageChange}
          onResetGame={handleResetGame}
          onOpenSettings={() => setActiveScreen("settings")}
          onRollDice={handleRollDice}
          goveeEnabled={settings.goveeEnabled}
        />
      )}
    </div>
  );
}

export default App;
