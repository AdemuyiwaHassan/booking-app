import * as express from "express";
import type { Request, Response } from "express";
import * as dotenv from "dotenv";

dotenv.config();

const app = express.default();
const port = process.env.PORT || 8080;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from Express with TypeScript!");
});

app.listen(port, () => {
  console.log(`Connected to backend on http://localhost:${port}`);
});
