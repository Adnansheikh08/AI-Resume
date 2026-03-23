"use client";

import { useState } from "react";
import ResumeForm from "@/components/ResumeForm";
import ResumeOutput from "@/components/ResumeOutput";

export default function Home() {
  const [resume, setResume] = useState("");

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-3">
            🚀 AI ATS Resume Generator
          </h1>
          <p className="text-gray-500 text-lg">
            Generate job-specific, ATS-friendly resumes in seconds
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white shadow-xl rounded-2xl p-6 md:p-10 border">
          {/* Form Section */}
          {!resume && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">
                📄 Enter Details
              </h2>
              <ResumeForm onGenerate={setResume} />
            </div>
          )}

          {/* Divider */}
          {resume && (
            <>
              <hr className="my-6 border-gray-200" />

              {/* Output Section */}
              <div>
                <h2 className="text-xl font-semibold mb-4 text-gray-700">
                  ✨ Generated Resume
                </h2>
                <ResumeOutput resume={resume} />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Built with ❤️ using Next.js & AI
        </p>
      </div>
    </main>
  );
}
