import { NextResponse } from "next/server";
import fs from "fs";

export const dynamic = "force-dynamic";

export async function GET() {
  const userConfigPath = process.env.USER_CONFIG_PATH;

  let llmFromFile = "";
  let openaiKeyFromFile = "";
  let azureKeyFromFile = "";
  if (userConfigPath && fs.existsSync(userConfigPath)) {
    try {
      const raw = fs.readFileSync(userConfigPath, "utf-8");
      const cfg = JSON.parse(raw || "{}");
      llmFromFile = cfg?.LLM || "";
      openaiKeyFromFile = cfg?.OPENAI_API_KEY || "";
      azureKeyFromFile = cfg?.AZURE_OPENAI_API_KEY || "";
    } catch { }
  }
  const llmFromEnv = process.env.LLM || "";
  const selectedLLM = (llmFromFile || llmFromEnv || "openai").trim();

  const openaiKeyFromEnv = process.env.OPENAI_API_KEY || "";
  const azureKeyFromEnv = process.env.AZURE_OPENAI_API_KEY || "";

  const openaiKey = (openaiKeyFromFile || openaiKeyFromEnv).trim();
  const azureKey = (azureKeyFromFile || azureKeyFromEnv).trim();

  const hasKey =
    selectedLLM === "azure_openai"
      ? Boolean(azureKey)
      : Boolean(openaiKey || azureKey);

  return NextResponse.json({ hasKey });
} 