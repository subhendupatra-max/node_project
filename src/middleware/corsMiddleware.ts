import cors from "cors";

export const corsMiddleware = cors({
  origin: [
    "http://localhost:3000", // frontend dev origin
    "https://your-production-domain.com", // production origin
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true, // allow cookies (e.g., refresh tokens)
});
