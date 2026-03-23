"use client";

import { useRef, useState } from "react";
import ModernTemplate from "./templates/ModernTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";

export default function ResumeOutput({ resume }) {
  const [template, setTemplate] = useState("modern");
  const resumeRef = useRef();

  const downloadPDF = async () => {
    const html2pdf = (await import("html2pdf.js")).default;

    const element = resumeRef.current;

    const opt = {
      margin: 0.5,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
      },
      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait",
      },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="mt-6">
      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTemplate("modern")}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          Modern
        </button>

        <button
          onClick={() => setTemplate("minimal")}
          className="px-3 py-1 bg-gray-500 text-white rounded"
        >
          Minimal
        </button>

        <button
          onClick={downloadPDF}
          className="px-3 py-1 bg-green-600 text-white rounded"
        >
          Download PDF
        </button>
      </div>

      {/* Resume Preview */}
      <div ref={resumeRef}>
        {template === "modern" ? (
          <ModernTemplate content={resume} />
        ) : (
          <MinimalTemplate content={resume} />
        )}
      </div>
    </div>
  );
}