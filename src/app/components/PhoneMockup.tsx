"use client";

import { useRef, useEffect } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  ThumbsUp,
  ThumbsDown,
  MoreVertical,
  Search,
  PlusSquare,
} from "lucide-react";

const VIDEOS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
];

const AutoVideo = ({ src }: { src: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    ref.current?.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      autoPlay
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
};

/* ---- Shared Action ---- */

const Action = ({
  icon: Icon,
  label,
  variant = "default",
}: {
  icon: any;
  label: string;
  variant?: "default" | "like" | "dislike";
}) => {
  const iconColor =
    variant === "like"
      ? "text-primary"
      : variant === "dislike"
      ? "text-muted-foreground"
      : "text-foreground";

  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="w-9 h-9 rounded-full bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center shadow-sm">
        <Icon size={16} className={iconColor} />
      </div>
      <span className="text-[10px] text-foreground">{label}</span>
    </div>
  );
};
/* ---- TikTok (Left phone) ---- */

const TikTokOverlay = () => (
  <>
    <div className="absolute top-4 left-0 right-0 z-20 mt-4 flex justify-center gap-4 text-sm">
      <span className="text-background">Following</span>
      <span className="font-bold border-b-2 border-background pb-0.5 text-background">
        For You
      </span>
    </div>

    <div className="absolute right-3 bottom-28  z-20 flex flex-col items-center gap-5">
      <Action icon={Heart} label="84.2K" />
      <Action icon={MessageCircle} label="1.2K" />
      <Action icon={Share2} label="Share" />
    </div>

    <div className="absolute bottom-6 left-3 right-14 z-20">
      <p className="font-semibold text-xs text-background">
        @jessica_travels
      </p>
      <p className="text-[10px] mt-1 leading-tight text-background">
        Exploring the hidden gems of Kyoto 🌸 #travel #japan
      </p>
    </div>
  </>
);

/* ---- Instagram Reels (Center phone) ---- */

const ReelsOverlay = () => (
  <>
    <div className="absolute sm:top-4 sm:left-4 sm:right-4 z-20 flex items-center justify-between">
      <span className="font-bold text-base text-background">Reels</span>
      <PlusSquare size={18} className="text-background" />
    </div>

        <div className="absolute right-3 bottom-28  z-20 flex flex-col items-center gap-5">
      <Action icon={Heart} label="234K"  />

      <Action icon={MessageCircle} label="1.8K"  />
      
    </div>

    <div className="absolute bottom-6 sm:left-3 sm:right-14 z-20 flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-muted" />
        <span className="text-xs font-semibold text-foreground">
          sarah.creates
        </span>
        <span className="text-[10px] border border-border rounded px-1.5 py-0.5 text-muted-foreground">
          Follow
        </span>
      </div>
      <p className="text-[10px] leading-tight text-muted-foreground">
        Day in the life of a designer 🎨 #design #ux #ui
      </p>
    </div>
  </>
);

/* ---- YouTube Shorts (Right phone) ---- */

const ShortsOverlay = () => (
  <>
    <div className="absolute sm:top-4 sm:right-3 z-20 flex items-center gap-3">
      <Search size={18} className="text-foreground" />
      <MoreVertical size={18} className="text-foreground" />
    </div>

  <div className="absolute right-3 bottom-28 z-20 flex flex-col items-center gap-5">
  <Action icon={ThumbsUp} label="15K" variant="like" />
  <Action icon={ThumbsDown} label="Dislike" variant="dislike" />
  <Action icon={MessageCircle} label="1.4K" />
  <Action icon={Share2} label="Share" />
</div>

    <div className="absolute bottom-6 left-3 right-14 z-20 flex items-center gap-2">
      <div className="w-6 h-6 rounded-full bg-muted" />
      <span className="text-xs font-semibold text-foreground">
        TechGeek
      </span>
      <span className="bg-destructive text-destructive-foreground text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase">
        Subscribe
      </span>
    </div>
  </>
);

/* ---- Phone Frame (UNCHANGED positioning) ---- */

const PhoneFrame = ({
  children,
  scale = 1,
  zIndex = 1,
  className = "",
}: any) => (
  <div
    className={`relative flex-shrink-0 ${className}`}
    style={{ transform: `scale(${scale})`, zIndex }}
  >
    <div
      className="relative overflow-hidden border border-border shadow-2xl bg-black"
      style={{
        width: "clamp(150px, 28vw, 220px)",
        height: "clamp(320px, 58vw, 460px)",
        borderRadius: "3rem",
      }}
    >
      {/* Outer metallic frame shine */}
      <div className="absolute inset-0 rounded-[3rem] ring-1 ring-white/10 pointer-events-none" />

      {/* Subtle inner bezel */}
      <div className="absolute inset-[4px] rounded-[2.7rem] border border-white/5 pointer-events-none" />

      {/* Dynamic Island / Notch */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-30 shadow-inner" />

      {/* Side buttons (left) */}
      <div className="absolute -left-[2px] top-24 w-[3px] h-10 bg-muted rounded-full opacity-60" />
      <div className="absolute -left-[2px] top-36 w-[3px] h-16 bg-muted rounded-full opacity-60" />

      {/* Power button (right) */}
      <div className="absolute -right-[2px] top-32 w-[3px] h-14 bg-muted rounded-full opacity-60" />

      {/* Screen content */}
      {children}

      {/* Glass reflection overlay */}
      <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-white/10 via-transparent to-white/5 pointer-events-none" />

      {/* Bottom shadow depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none rounded-[3rem]" />
    </div>
  </div>
);
/* ---- Main ---- */

const PhoneMockups = () => {
  return (
<div className="relative w-full max-w-5xl mx-auto flex-1 min-h-0 mt-10 px-4">
      <div className="flex items-end justify-center">
        <PhoneFrame
          scale={0.9}
          zIndex={1}
          className="-m mb-1 -rotate-8 translate-x-3 transform transition duration-200 hover:scale-110 ease-in-out"
        >
          <AutoVideo src={VIDEOS[0]} />
          <TikTokOverlay />
        </PhoneFrame>

        <PhoneFrame
          scale={1}
          zIndex={10}
          className="-mr-8 mb-1 transform transition duration-200 hover:scale-110 ease-in-out"
        >
          <AutoVideo src={VIDEOS[1]} />
          <ReelsOverlay />
        </PhoneFrame>

        <PhoneFrame
          scale={0.9}
          zIndex={1}
          className="-ml-8 mb-1 rotate-8 translate-x-13 transform transition duration-200 hover:scale-110 ease-in-out"
        >
          <AutoVideo src={VIDEOS[2]} />
          <ShortsOverlay />
        </PhoneFrame>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-50 pointer-events-none z-30 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
};

export default PhoneMockups;


