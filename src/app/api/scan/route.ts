import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI herkenning staat nog niet aan. Voeg OPENAI_API_KEY toe aan je Codespaces secrets of .env.local." },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const image = typeof body.image === "string" ? body.image : "";
    if (!/^data:image\/(jpeg|jpg|png|webp);base64,/.test(image) || image.length > 9_000_000) {
      return NextResponse.json({ error: "Ongeldige foto. Gebruik een JPG, PNG of WEBP tot ongeveer 6 MB." }, { status: 400 });
    }

    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.CARZARO_VISION_MODEL || "gpt-4o-mini",
        store: false,
        input: [{
          role: "user",
          content: [
            {
              type: "input_text",
              text: [
                "Identify the main vehicle in this photo for an automotive community app.",
                "Return only a JSON object with keys brand, model, modelYear, vehicleType, confidence, description.",
                "vehicleType must be exactly Cars, Motorcycles, or Mopeds.",
                "confidence must be a number from 0 to 1.",
                "Only state a model year when visually identifiable with reasonable confidence, otherwise use an empty string.",
                "Do not invent exact trim, engine, horsepower, registration data, or market value.",
                "If the image is not a vehicle or the model cannot be identified, use empty brand and model strings and explain briefly in description.",
              ].join(" "),
            },
            { type: "input_image", image_url: image, detail: "high" },
          ],
        }],
      }),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "De AI dienst kon de foto niet verwerken." },
        { status: upstream.status === 429 ? 429 : 502 },
      );
    }

    const outputText = (data.output || [])
      .flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content || [])
      .filter((item: { type?: string }) => item.type === "output_text")
      .map((item: { text?: string }) => item.text || "")
      .join("\n");
    const cleaned = outputText.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
    const parsed = JSON.parse(cleaned);
    const allowedTypes = ["Cars", "Motorcycles", "Mopeds"];
    const result = {
      brand: typeof parsed.brand === "string" ? parsed.brand.slice(0, 60) : "",
      model: typeof parsed.model === "string" ? parsed.model.slice(0, 100) : "",
      modelYear: /^\d{4}$/.test(String(parsed.modelYear || "")) ? String(parsed.modelYear) : "",
      vehicleType: allowedTypes.includes(parsed.vehicleType) ? parsed.vehicleType : "Cars",
      confidence: Math.max(0, Math.min(1, Number(parsed.confidence) || 0)),
      description: typeof parsed.description === "string" ? parsed.description.slice(0, 500) : "",
    };
    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "De scan is mislukt. Probeer een scherpere foto." }, { status: 500 });
  }
}
