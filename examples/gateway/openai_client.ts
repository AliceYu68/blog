// Call Models Through the Vectoree Gateway
// https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/
//
// Same three fields as that essay: base URL, project key, model.
// The TypeScript samples in the GPT-6.2 gateway post read VECTOREE_API_KEY.
// Placeholder form: sk-ve-v1-your-key. Do not commit a real key.
// Do not use NEXT_PUBLIC_ and do not ship the key in a browser bundle.

import OpenAI from "openai";

const apiKey = process.env.VECTOREE_API_KEY;
if (!apiKey || apiKey === "sk-ve-v1-your-key") {
  throw new Error(
    "Set VECTOREE_API_KEY to your project key. Placeholder form: sk-ve-v1-your-key",
  );
}

const client = new OpenAI({
  baseURL: "https://vectoree.ai/api/v1",
  apiKey,
});

const completion = await client.chat.completions.create({
  model: "vectoree/auto",
  messages: [{ role: "user", content: "Hello" }],
});

console.log(completion.choices[0]?.message?.content);
