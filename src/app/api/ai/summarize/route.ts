import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text || text.trim().length < 10) {
      return NextResponse.json({ error: "Insufficient clinical note corpus text" }, { status: 400 });
    }

    // Multi-layer regex simulator to extract conditions, vitals & recommendations
    const textLower = text.toLowerCase();
    const extractedKeywords: string[] = [];

    if (textLower.includes("pain") || textLower.includes("ache")) extractedKeywords.push("Pain Management Cycle");
    if (textLower.includes("bp") || textLower.includes("blood pressure")) extractedKeywords.push("Hypertension/Vascular Inquest");
    if (textLower.includes("cough") || textLower.includes("breath")) extractedKeywords.push("Pulmonary Review");
    if (textLower.includes("fever") || textLower.includes("temp")) extractedKeywords.push("Infection Control Track");

    // Structure a simulated NLP-driven medical abstract summarizing the text
    const summary = `CLINICAL ABSTRACT SUMMARY (AI GENERATED):
• Primary Presentation: Patient exhibits symptomatic ${extractedKeywords.join(", ") || "generalized concerns"} based on narrative record intake.
• Active Symptoms Identified: "${text.slice(0, 120)}${text.length > 120 ? '...' : ''}"
• Clinical Correlation Needed: Perform targeted visual and diagnostic reviews corresponding to extracted clusters.
• Recommendation: Reconcile existing active medication history before new pharmaceutical ingestion.`;

    return NextResponse.json({
      success: true,
      engine: "CareSync Medical-NLP-Base-v2",
      summaryBullets: summary.split("\n").filter(l => l.startsWith("•")),
      rawSummary: summary
    });

  } catch (error) {
    return NextResponse.json({ error: "NLP Extraction Loop Failure" }, { status: 500 });
  }
}
