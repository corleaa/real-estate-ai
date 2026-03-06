import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY lipsește." },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey,
    });

    const body = await req.json();

    const prompt = `
Ești un expert în marketing imobiliar din România.

Date proprietate:
Tip: ${body.tip}
Camere: ${body.camere}
Oraș: ${body.oras}
Cartier: ${body.cartier}
Suprafață: ${body.suprafata}
Preț: ${body.pret}
Etaj: ${body.etaj}
An: ${body.an}
Facilități: ${body.facilitati}
Stil: ${body.stil}

Generează:

1. Titlu portal
2. Descriere 150-200 cuvinte
3. 5 bullet points
4. Postare social media
5. Script TikTok
6. Mesaj WhatsApp

Răspunde STRICT JSON:

{
  "title": "",
  "description": "",
  "bullets": [],
  "social": "",
  "scriptTikTok": "",
  "mesajWhatsApp": ""
}
`;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    let text = response.output_text;
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    const parsed = JSON.parse(text);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Generate route error:", error);

    return NextResponse.json(
      { error: "Nu s-a putut genera conținut." },
      { status: 500 }
    );
  }
}