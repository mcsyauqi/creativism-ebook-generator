import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const {
      chapterTitle,
      chapterId,
      ebookTitle,
      customization
    } = await request.json();

    const systemPrompt = `Kamu adalah penulis ebook profesional yang ahli dalam digital marketing, SEO, dan social media.
Tulis konten dalam Bahasa Indonesia yang mudah dipahami, praktis, dan actionable.
Gunakan gaya penulisan yang profesional namun tetap friendly dan engaging.

Struktur konten harus mencakup:
1. Pengantar singkat tentang topik
2. Penjelasan mendalam dengan contoh konkret
3. Tips praktis yang bisa langsung diterapkan
4. Kesalahan umum yang harus dihindari (jika relevan)

${customization?.companyName ? `Sebutkan ${customization.companyName} sebagai contoh atau referensi jika relevan.` : ''}
${customization?.industryExamples ? `Berikan contoh dari industri: ${customization.industryExamples}` : ''}

Format output dalam JSON dengan struktur:
{
  "content": "konten lengkap chapter dalam format markdown (gunakan ## untuk sub-heading, **bold** untuk emphasis, - untuk bullet points)",
  "keyTakeaways": ["takeaway 1", "takeaway 2", "takeaway 3"]
}

PENTING: Hanya kembalikan JSON valid tanpa text lain. Konten minimal 400 kata.`;

    const userPrompt = `Tulis Chapter ${chapterId}: "${chapterTitle}" untuk ebook "${ebookTitle}".`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      messages: [
        {
          role: "user",
          content: userPrompt,
        },
      ],
      system: systemPrompt,
    });

    const responseText = message.content[0].type === 'text'
      ? message.content[0].text
      : '';

    // Parse JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Invalid response format");
    }

    const parsedContent = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      chapterId,
      title: chapterTitle,
      content: parsedContent.content,
      keyTakeaways: parsedContent.keyTakeaways || [],
    });
  } catch (error) {
    console.error("Error generating chapter:", error);
    return NextResponse.json(
      { error: "Failed to generate chapter content" },
      { status: 500 }
    );
  }
}
