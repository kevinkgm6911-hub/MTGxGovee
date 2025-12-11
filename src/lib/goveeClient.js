// src/lib/goveeClient.js

export async function sendGameEventToLights(eventType, playerColor, goveeConfig) {
  const { apiKey, deviceId, model } = goveeConfig || {};

  if (!apiKey || !deviceId || !model) {
    console.warn("Govee config missing; skipping light event.");
    return;
  }

  try {
    const res = await fetch("/.netlify/functions/govee-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: eventType,
        playerColor,
        apiKey,
        deviceId,
        model,
      }),
    });

    if (!res.ok) {
      console.error("Govee event error", await res.text());
    }
  } catch (err) {
    console.error("Network error sending Govee event", err);
  }
}
