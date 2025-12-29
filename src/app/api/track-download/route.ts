import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    const webhookUrl = process.env.ZAPIER_WEBHOOK_URL;

    if (!webhookUrl) {
      console.warn("Zapier webhook URL not configured");
      return NextResponse.json({ success: true, message: "Webhook not configured" });
    }

    // Send data to Zapier webhook
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: data.email,
        name: data.name,
        company: data.company,
        templateId: data.templateId,
        templateTitle: data.templateTitle,
        downloadedAt: data.downloadedAt,
        source: "creativism-ebook-generator",
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send to Zapier");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error tracking download:", error);
    // Don't fail the download if tracking fails
    return NextResponse.json({ success: false, error: "Tracking failed" });
  }
}
