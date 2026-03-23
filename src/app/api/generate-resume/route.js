import { NextResponse } from "next/server";
import { generateResume } from "@/lib/deepseek";

export async function POST(req) {
  try {
    const { jobDescription, userData } = await req.json();

    const prompt = `
Act as a senior ATS resume optimizer.

Job Description:
${jobDescription}

Candidate Details:
${userData}

Instructions:
- Extract important keywords from JD
- Match candidate skills
- Optimize resume for ATS
- Use bullet points
- Use strong action verbs

Return:
- Professional ATS-friendly resume
- Clean markdown format
- Sections: Summary, Skills, Experience, Projects, Education
`;

    const resume = await generateResume(prompt);

    return NextResponse.json({ resume });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate resume" },
      { status: 500 }
    );
  }
}