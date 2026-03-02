import { Play, Shield } from "lucide-react";
import PhoneMockups from "../components/PhoneMockup";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-hidden">
      {/* Navbar */}
      <nav className="w-full px-6 md:px-12 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground">ShortsVid</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Features</a>
          <a href="#" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#" className="hover:text-foreground transition-colors">Blog</a>
        </div>
        <button className="bg-foreground text-background px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center px-6 pt-6 md:pt-10">
        {/* Beta badge */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-border text-sm text-muted-foreground mb-6">
          <span className="w-2 h-2 rounded-full bg-primary"></span>
          <span>Now in Beta</span>
          <span className="text-border">·</span>
          <span>Join 2K+ creators</span>
          <span>→</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground text-center leading-tight tracking-tight max-w-3xl">
          Create viral shorts
          <br />
          in seconds, not hours.
        </h1>

        {/* Subheading */}
        <p className="text-muted-foreground text-center mt-4 md:mt-6 max-w-xl text-base md:text-lg leading-relaxed">
          The AI-first video editor designed for creators. Turn text into engaging
          vertical videos for TikTok, Reels, and Shorts instantly.
        </p>

        {/* CTA Input */}
        <div className="mt-8 flex items-center bg-background border border-border rounded-full pl-5 pr-1.5 py-1.5 shadow-sm w-full max-w-md">
          <input
            type="text"
            placeholder="username"
            className="bg-transparent outline-none text-foreground placeholder:text-muted-foreground flex-1 text-sm"
          />
          <span className="text-muted-foreground text-sm mr-2">.shortsv.id</span>
          <button className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
            Claim your link
          </button>
        </div>

        {/* No credit card */}
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs mt-3">
          <Shield className="w-3.5 h-3.5" />
          <span>No Credit Card Required</span>
        </div>

        {/* Phone mockups with fade */}
        <PhoneMockups />
      </main>
    </div>
  );
};

export default Index;
