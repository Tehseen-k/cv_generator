import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export async function POST(req: NextRequest) {
  try {
    const { field, content, action = "enhance", context } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: "GROQ_API_KEY is not configured." }, { status: 500 });
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const cvContext = `Available CV context:
Personal Info: ${JSON.stringify(context?.personalInfo || {})}
Summary: ${context?.summary || ""}
Experience: ${context?.experience || ""}
Education: ${context?.education || ""}
Projects: ${context?.projects || ""}
Skills: ${context?.skills || ""}`;

    let prompt = "";
    if (field === "summary") {
      prompt =
        action === "generate"
          ? `You are an expert CV writer. Create a professional summary for a resume using the available CV context. Keep it concise, ATS-friendly, and strong. Return ONLY the summary text.\n\n${cvContext}`
          : `You are an expert CV writer. Rewrite the following professional summary to be more impactful, concise, and ATS-friendly. Return ONLY the rewritten summary.\n\n${cvContext}\n\nOriginal: ${content}`;
    } else if (field === "about") {
      prompt =
        action === "generate"
          ? `Write a polished "About Me" or profile section for a CV using the available CV context. Keep it human, confident, and professional. Return ONLY the text.\n\n${cvContext}`
          : `Improve the following CV about/profile text so it sounds professional, polished, and concise. Return ONLY the rewritten text.\n\n${cvContext}\n\nOriginal: ${content}`;
    } else if (field === "intro") {
      prompt =
        action === "generate"
          ? `Write a short professional intro for the top of a CV using the available CV context. Keep it crisp and recruiter-friendly. Return ONLY the text.\n\n${cvContext}`
          : `Improve the following short CV intro so it is sharper and more professional. Return ONLY the rewritten text.\n\n${cvContext}\n\nOriginal: ${content}`;
    } else if (field === "experience") {
      prompt =
        action === "generate"
          ? `Write a strong experience description for a CV based on the available CV context. Use achievement-oriented bullet points and professional language. Return ONLY the description text.\n\n${cvContext}\n\nCurrent details: ${content}`
          : `Improve the following job experience description. Use strong action verbs, quantify achievements where possible, and format it as clear professional bullet points. Return ONLY the rewritten text.\n\n${cvContext}\n\nOriginal: ${content}`;
    } else if (field === "project") {
      prompt =
        action === "generate"
          ? `Write a stronger project description for a CV using the available CV context. Highlight problem solved, result, responsibilities, and technologies when possible. Return ONLY the project description.\n\n${cvContext}\n\nCurrent details: ${content}`
          : `Enhance the following project description for a CV. Make it clear, technical, and outcome-oriented. Return ONLY the rewritten text.\n\n${cvContext}\n\nOriginal: ${content}`;
    } else {
      prompt = `You are an expert CV writer. Improve the following text to sound more professional and impactful. Return ONLY the rewritten text.\n\n${cvContext}\n\nOriginal: ${content}`;
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a world-class professional resume writer.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 512,
    });

    const enhancedText = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ enhancedText });
  } catch (error: unknown) {
    console.error("Groq API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to enhance text" },
      { status: 500 }
    );
  }
}
