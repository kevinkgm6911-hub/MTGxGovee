// NEW: Test event
if (type === "TEST") {
  // turn blue
  const res1 = await fetch(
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
        cmd: {
          name: "color",
          value: { r: 80, g: 120, b: 255 }, // nice blue
        },
      }),
    }
  );

  await new Promise((resolve) => setTimeout(resolve, 2000));

  // fade back to soft white
  const res2 = await fetch(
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
        cmd: {
          name: "color",
          value: { r: 255, g: 255, b: 255 },
        },
      }),
    }
  );

  return {
    statusCode: 200,
    body: JSON.stringify({ ok: true, test: true }),
  };
}
