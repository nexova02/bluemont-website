export default function VideoBackground() {
  return (
    <div className="fixed inset-0 z-[0] overflow-hidden bg-black pointer-events-none">
      <video 
        src="/bg-video.mp4"
        autoPlay 
        muted 
        loop 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[4px] saturate-150 contrast-125"
      ></video>
      <div className="absolute inset-0 bg-[#000116]/60 mix-blend-multiply pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay pointer-events-none"></div>
    </div>
  );
}
