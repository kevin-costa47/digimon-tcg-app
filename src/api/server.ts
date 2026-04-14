import express from "express";
import cors from "cors";
import filters from "./filters/routes";
import { toNodeHandler } from "better-auth/node";
import auth from "./lib/auth";

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // Required for Better Auth to send/receive cookies
  }),
);
app.use(express.json());

app.all("/api/auth/*path", toNodeHandler(auth));
app.use("/api", filters);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
