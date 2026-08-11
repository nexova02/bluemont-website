export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#01000B] pointer-events-none">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay z-10"></div>
      <div className="absolute inset-0 blur-[120px] md:blur-[160px] opacity-60">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#021562] animate-aurora-1 mix-blend-screen"></div>
        <div className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#3886E1] animate-aurora-2 mix-blend-screen opacity-50"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[70vw] h-[70vw] rounded-full bg-[#5B8ECF] animate-aurora-3 mix-blend-screen opacity-30"></div>
        <div className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] rounded-full bg-[#000116] animate-aurora-4 mix-blend-multiply"></div>
      </div>
    </div>
  );
}
