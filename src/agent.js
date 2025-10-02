import { Router } from "express";
import ollama from "ollama";

export const agentRoutes = Router();

agentRoutes.get("/chat", async (req, res) => {
  return res.json({ message: "Hello from agent!" });
});

agentRoutes.post("/chat", async (req, res) => {
  const { message } = req.body;

  const response = await ollama.chat({
    model: "gemma3:1b",
    messages: [{ role: "user", content: message }],
  });

  return res.send(response.message.content);
});
