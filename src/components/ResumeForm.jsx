"use client";

import { useState } from "react";

export default function ResumeForm({ onGenerate }) {
  const [jobDescription, setJobDescription] = useState("");
  const [userData, setUserData] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobDescription, userData }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      onGenerate(data.resume);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        placeholder="Paste Job Description"
        className="w-full p-3 border rounded"
        rows={6}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <textarea
        placeholder="Enter your details"
        className="w-full p-3 border rounded"
        rows={6}
        onChange={(e) => setUserData(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Generating..." : "Generate Resume"}
      </button>

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}