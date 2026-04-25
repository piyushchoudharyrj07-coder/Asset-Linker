import bmwVideo from "@assets/BMW_1777135020062.mp4";

export function VideoBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-50 pointer-events-none overflow-hidden">
      <video
        src={bmwVideo}
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover -z-50"
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[4px] mix-blend-multiply" />
    </div>
  );
}
