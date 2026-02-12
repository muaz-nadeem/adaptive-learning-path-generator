import express, { type Request, type Response } from "express";
import cors from "cors";
import { json } from "body-parser";
import { solveProblem } from "./solver/SolutionEngine";
import type { SolveRequestBody } from "./solver/types";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(json());

app.post("/api/solve", async (req: Request, res: Response) => {
  const body = req.body as SolveRequestBody | undefined;

  if (!body || typeof body.problemText !== "string") {
    return res.status(400).json({ message: "Invalid request body." });
  }

  try {
    const result = await solveProblem(body.problemText);
    return res.status(200).json(result);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unable to solve the problem right now.";
    return res.status(500).json({ message });
  }
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Solver backend listening on http://localhost:${PORT}`);
});

