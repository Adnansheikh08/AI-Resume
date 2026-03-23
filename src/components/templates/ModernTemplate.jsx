export default function ModernTemplate({ content }) {
  return (
    <div
      className="p-6 rounded-lg"
      style={{
        backgroundColor: "#ffffff",
        color: "#000000",
      }}
    >
      <h1 style={{ color: "#2563eb", fontSize: "24px", fontWeight: "bold" }}>
        ATS Resume
      </h1>

      <div style={{ whiteSpace: "pre-wrap", marginTop: "10px" }}>
        {content}
      </div>
    </div>
  );
}