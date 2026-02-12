import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  // eslint-disable-next-line no-console
  console.warn("GEMINI_API_KEY is not set. The solver will not work correctly without it.");
}

export const gemini = new GoogleGenerativeAI(apiKey ?? "");

