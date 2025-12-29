import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function translateText(
  text: string,
  from: "ru",
  to: "az" | "en"
): Promise<string> {
  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "You are a professional translator.",
      },
      {
        role: "user",
        content: `Translate from ${from} to ${to}: ${text}`,
      },
    ],
  });

  return res.choices[0].message.content?.trim() || "";
}
