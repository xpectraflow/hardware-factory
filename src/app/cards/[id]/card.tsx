export function Card({ label, title }: { label: string; title: string }) {
  return (
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      background: "#0a0b0d", color: "#f7f8f8", padding: "62px 74px",
      fontFamily: "Geist", fontWeight: 500, justifyContent: "space-between",
    }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 47, letterSpacing: -2 }}>
        <div style={{ display: "flex", marginRight: 21, transform: "skewX(-24deg)" }}>
          {[0, 1, 2, 3].map(i => <div key={i} style={{ height: 34, width: 7, marginRight: 6, background: "#ff793f" }} />)}
        </div>
        xpectra
      </div>
      <div style={{ display: "flex", fontSize: 82, letterSpacing: -4, lineHeight: 1.09, maxWidth: 1030 }}>{title}</div>
      <div style={{ display: "flex", borderTop: "2px solid #3c3e41", paddingTop: 24, color: "#ff864d", fontSize: 25, letterSpacing: 3, textTransform: "uppercase" }}>{label}</div>
    </div>
  );
}
