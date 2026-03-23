export default function MinimalTemplate({ content }) {
  return (
    <div
      style={{
        backgroundColor: "#f9fafb",
        color: "#000000",
        padding: "20px",
      }}
    >
      <div style={{ whiteSpace: "pre-wrap" }}>
        {content}
      </div>
    </div>
  );
}