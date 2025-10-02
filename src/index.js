import express from "express";
import { agentRoutes } from "./agent.js";
import cors from "cors";

const app = express();
const port = 3001;

app.use(express.json());
app.use(cors());

app.get("/", (_, res) => {
  res.send("Hello World!");
});

app.use(agentRoutes);

app.listen(port, () => {
  console.log(`Chat rodando na porta ${port}`);
});
