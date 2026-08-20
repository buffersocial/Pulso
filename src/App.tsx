import { Ticker, Masthead, Footer } from "./components/chrome";
import { Lead, StoryGrid, StatsBand, Radar } from "./components/sections";

function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div
        className="glow -top-40 right-[-10%] h-[34rem] w-[34rem] bg-signal/25"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="glow top-[38%] left-[-14%] h-[30rem] w-[30rem] bg-amber/20"
        style={{ animationDelay: "-14s" }}
      />
      <div
        className="glow bottom-[-18%] right-[16%] h-[32rem] w-[32rem] bg-mint/15"
        style={{ animationDelay: "-20s" }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Ambient />
      <div className="noise pointer-events-none fixed inset-0 z-40" aria-hidden="true" />

      <div className="relative z-10">
        <Ticker />
        <Masthead />
        <main>
          <Lead />
          <StoryGrid />
          <StatsBand />
          <Radar />
        </main>
        <Footer />
      </div>
    </div>
  );
}
