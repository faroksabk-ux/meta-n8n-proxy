export default async function handler(req, res) {
  const VERIFY_TOKEN = "maatar_test_123";
  const N8N_WEBHOOK_URL = "https://farouksabek.app.n8n.cloud/webhook/a75647d5-4604-4430-b410-45784f78b863";

  if (req.method === "GET") {
    const mode = req.query["hub.mode"] || req.query["hub_mode"];
    const token = req.query["hub.verify_token"] || req.query["hub_verify_token"];
    const challenge = req.query["hub.challenge"] || req.query["hub_challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN && challenge) {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.status(200).send(String(challenge));
    }

    return res.status(403).send("Verification failed");
  }

  if (req.method === "POST") {
    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body || {})
      });

      const text = await response.text();
      return res.status(response.status).send(text);
    } catch (error) {
      return res.status(500).json({ error: "Failed to forward to n8n" });
    }
  }

  return res.status(405).send("Method not allowed");
}