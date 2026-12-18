import { PillButton } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <main
      id="main"
      className="page-x"
      style={{
        minHeight: "70svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
        paddingTop: 140,
        paddingBottom: 80,
        textAlign: "center",
      }}
    >
      <h1 style={{ font: "600 clamp(64px, 12vw, 160px)/0.9 var(--ff-heading)", color: "var(--c-purple)" }}>Not here.</h1>
      <p style={{ font: "400 16px/24px var(--ff-body)", maxWidth: 420 }}>
        That page doesn’t exist — perhaps it was never quite intended.
      </p>
      <PillButton href="/" label="Back home" />
    </main>
  );
}
