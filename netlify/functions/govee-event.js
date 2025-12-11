// netlify/functions/govee-event.js

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: "Method not allowed" }),
      };
    }

    const body = JSON.parse(event.body || "{}");
    const { type, playerColor, apiKey, deviceId, model } = body;

    // Use user-provided values if present, otherwise fall back to env vars
    const apiKeyToUse = apiKey || process.env.GOVEE_API_KEY;
    const deviceToUse = deviceId || process.env.GOVEE_DEVICE_ID;
    const modelToUse = model || process.env.GOVEE_DEVICE_MODEL;

    if (!apiKeyToUse || !deviceToUse || !modelToUse) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: "Missing Govee credentials (apiKey, deviceId, model).",
        }),
      };
    }

    let command = null;

    if (type === "BIG_DAMAGE") {
      command = {
        name: "color",
        value: hexToRgb(playerColor || "#ff0000"),
      };
    } else if (type === "LIFE_GAIN") {
      command = {
        name: "color",
        value: hexToRgb("#00ff7f"),
      };
    } else if (type === "SMALL_DAMAGE") {
      command = {
        name: "color",
        value: hexToRgb(playerColor || "#ffffff"),
      };
    }

    if (!command) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Unknown event type" }),
      };
    }

    const response = await fetch(
      "https://developer-api.govee.com/v1/devices/control",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Govee-API-Key": apiKeyToUse,
        },
        body: JSON.stringify({
          device: deviceToUse,
          model: modelToUse,
          cmd: command,
        }),
      }
    );

    const data = await response.json();

    return {
      statusCode: response.status,
      body: JSON.stringify(data),
    };
  } catch (err) {
    console.error("Govee function error", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server error" }),
    };
  }
};

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}
