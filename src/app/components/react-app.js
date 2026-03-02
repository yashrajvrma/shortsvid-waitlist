import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

const customStyles = {
  phoneMockup: {
    borderRadius: '40px',
    boxShadow: '0 0 0 8px #1a1a1a, 0 0 0 9px #333, 0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    background: '#000',
    overflow: 'hidden',
    position: 'relative',
  },
  notch: {
    position: 'absolute',
    top: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '120px',
    height: '35px',
    background: '#000',
    borderBottomLeftRadius: '20px',
    borderBottomRightRadius: '20px',
    zIndex: 20,
  },
  cssVars: {
    '--background': '#ffffff',
    '--foreground': '#2a2a2a',
    '--primary': '#4f46e5',
    '--primary-foreground': '#ffffff',
    '--card': '#ffffff',
    '--card-foreground': '#2a2a2a',
    '--popover': '#ffffff',
    '--popover-foreground': '#2a2a2a',
    '--secondary': '#f4f4f5',
    '--secondary-foreground': '#18181b',
    '--muted': '#fbfbfb',
    '--muted-foreground': '#71717a',
    '--accent': '#f4f4f5',
    '--accent-foreground': '#18181b',
    '--destructive': '#ef4444',
    '--destructive-foreground': '#ffffff',
    '--border': '#e4e4e7',
    '--input': '#e4e4e7',
    '--ring': '#4f46e5',
    '--radius': '0.7rem',
  }
};

const Navbar = () => (
  <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 w-full">
    <nav className="bg-white/80 backdrop-blur-md border border-gray-200/60 shadow-sm rounded-full px-5 py-3 flex items-center justify-between gap-8 max-w-4xl w-full">
      <a href="#" className="flex items-center gap-2 font-bold text-lg tracking-tight text-gray-900">
        <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </div>
        ShortsVid
      </a>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
        <a href="#" className="hover:text-gray-900 transition-colors">Features</a>
        <a href="#" className="hover:text-gray-900 transition-colors">Pricing</a>
        <a href="#" className="hover:text-gray-900 transition-colors">Blog</a>
      </div>
      <a href="#" className="bg-indigo-600 hover:bg-indigo-600/90 text-white text-sm font-semibold px-5 py-2 rounded-full transition-all shadow-sm">
        Get Started
      </a>
    </nav>
  </div>
);

const TikTokPhone = () => (
  <div
    className="absolute z-10 transition-transform duration-500 hover:z-20 hover:scale-105 origin-bottom"
    style={{ transform: 'translateX(-280px) translateY(40px) rotate(-6deg)' }}
  >
    <div style={{ ...customStyles.phoneMockup, width: '300px', height: '620px' }}>
      <div style={customStyles.notch}></div>
      <div
        className="w-full h-full bg-cover bg-center relative"
        style={{
          backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0.4) 80%, rgba(0,0,0,0.8) 100%), url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')"
        }}
      >
        <div className="absolute top-12 w-full flex justify-center text-white/90 text-sm font-semibold gap-4">
          <span className="opacity-60">Following</span>
          <span className="border-b-2 border-white pb-1">For You</span>
        </div>
        <div className="absolute bottom-24 right-4 flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg className="text-white w-6 h-6 fill-white" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
              </svg>
            </div>
            <span className="text-white text-xs font-medium">84.2K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg className="text-white w-6 h-6 fill-white" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"></path>
              </svg>
            </div>
            <span className="text-white text-xs font-medium">1.2K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg className="text-white w-6 h-6 fill-white" viewBox="0 0 24 24">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"></path>
              </svg>
            </div>
            <span className="text-white text-xs font-medium">Share</span>
          </div>
        </div>
        <div className="absolute bottom-8 left-4 right-16">
          <div className="text-white font-semibold mb-2 text-sm">@jessica_travels</div>
          <div className="text-white/90 text-sm leading-snug mb-3">Exploring the hidden gems of Kyoto 🌸 #travel #japan #aesthetic</div>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"></path>
            </svg>
            <span>Original Sound - Chill Vibes</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const InstagramPhone = () => (
  <div
    className="absolute z-30 transition-transform duration-500 hover:z-40 hover:scale-105 origin-bottom"
    style={{ transform: 'translateY(0px)' }}
  >
    <div style={{ ...customStyles.phoneMockup, width: '310px', height: '640px' }}>
      <div style={customStyles.notch}></div>
      <div
        className="w-full h-full bg-cover bg-center relative"
        style={{
          backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.8) 100%), url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')"
        }}
      >
        <div className="absolute top-12 left-4 right-4 flex justify-between items-center z-10">
          <span className="text-white text-xl font-bold">Reels</span>
          <svg className="text-white w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
          </svg>
        </div>
        <div className="absolute bottom-20 right-4 flex flex-col items-center gap-5 z-10">
          <div className="flex flex-col items-center gap-1">
            <svg className="text-white w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
            <span className="text-white text-xs">234K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg className="text-white w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
            </svg>
            <span className="text-white text-xs">1.8K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg className="text-white w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          </div>
          <div
            className="w-7 h-7 border-2 border-white rounded bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=60')" }}
          ></div>
        </div>
        <div className="absolute bottom-6 left-4 right-16 z-10">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-8 h-8 rounded-full border border-white bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=60')" }}
            ></div>
            <span className="text-white font-semibold text-sm">sarah.creates</span>
            <button className="border border-white/60 text-white text-xs px-2 py-0.5 rounded ml-2 backdrop-blur-sm">Follow</button>
          </div>
          <p className="text-white text-sm mb-3">Day in the life of a designer 🎨 #design #ux #ui</p>
          <div className="flex items-center gap-2 text-white/80 text-xs px-2 py-1 bg-black/30 rounded-full w-fit backdrop-blur-sm">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"></path>
            </svg>
            <span>Original Audio</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const YouTubePhone = () => (
  <div
    className="absolute z-10 transition-transform duration-500 hover:z-20 hover:scale-105 origin-bottom"
    style={{ transform: 'translateX(280px) translateY(40px) rotate(6deg)' }}
  >
    <div style={{ ...customStyles.phoneMockup, width: '300px', height: '620px' }}>
      <div style={customStyles.notch}></div>
      <div
        className="w-full h-full bg-cover bg-center relative"
        style={{
          backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0.4) 80%, rgba(0,0,0,0.8) 100%), url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')"
        }}
      >
        <div className="absolute top-12 right-4 flex gap-4 text-white z-10">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path>
          </svg>
        </div>
        <div className="absolute bottom-28 right-2 flex flex-col items-center gap-6 z-10">
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-gray-800/60 flex items-center justify-center">
              <svg className="text-white w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z"></path>
              </svg>
            </div>
            <span className="text-white text-xs font-medium">15K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-gray-800/60 flex items-center justify-center">
              <svg className="text-white w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M15 4V1H9v3H5v11h14V4zM6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"></path>
              </svg>
            </div>
            <span className="text-white text-xs font-medium">Dislike</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-gray-800/60 flex items-center justify-center">
              <svg className="text-white w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"></path>
              </svg>
            </div>
            <span className="text-white text-xs font-medium">1.4K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-gray-800/60 flex items-center justify-center">
              <svg className="text-white w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"></path>
              </svg>
            </div>
            <span className="text-white text-xs font-medium">Share</span>
          </div>
          <div className="w-9 h-9 bg-red-600 rounded flex items-center justify-center shadow-lg">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="absolute bottom-6 left-4 right-16 z-10">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-8 h-8 rounded-full bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=60')" }}
            ></div>
            <span className="text-white font-semibold text-sm">TechGeek</span>
            <button className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Subscribe</button>
          </div>
          <p className="text-white text-sm">Retro gaming setup tour! 🕹️ #gaming #retro #setup</p>
        </div>
      </div>
    </div>
  </div>
);

const HeroSection = () => {
  const [username, setUsername] = useState('');
  const [claimed, setClaimed] = useState(false);

  const handleClaim = () => {
    if (username.trim()) {
      setClaimed(true);
      setTimeout(() => setClaimed(false), 3000);
    }
  };

  return (
    <main className="flex-grow flex flex-col items-center pt-32 w-full max-w-7xl mx-auto px-4 sm:px-6 relative">
      <div className="mb-8">
        <a href="#" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50/50 transition-colors">
          <span className="flex h-2 w-2 rounded-full bg-indigo-600"></span>
          <span className="text-xs font-medium text-gray-500">
            Now in Beta <span className="mx-1">·</span> Join 2K+ creators
          </span>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </a>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-center tracking-tight leading-tight text-gray-900 mb-6 max-w-4xl mx-auto" style={{ lineHeight: '1.1' }}>
        Create viral shorts<br />
        in seconds, not hours.
      </h1>

      <p className="text-lg md:text-xl text-gray-500 text-center max-w-2xl mx-auto mb-10 leading-relaxed">
        The AI-first video editor designed for creators. Turn text into engaging vertical videos for TikTok, Reels, and Shorts instantly.
      </p>

      <div className="w-full max-w-md mx-auto mb-4 relative z-10">
        <div className="flex items-center p-1.5 bg-white border border-gray-200 shadow-sm rounded-full focus-within:ring-2 focus-within:ring-indigo-600/20 transition-all">
          <input
            type="text"
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleClaim()}
            className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-gray-900 placeholder:text-gray-400"
          />
          <div className="flex items-center gap-2 pr-1.5">
            <span className="text-sm font-medium text-gray-500 hidden sm:block">.shortsv.id</span>
            <button
              onClick={handleClaim}
              className="bg-indigo-600 hover:bg-indigo-600/90 text-white text-sm font-medium px-5 py-2.5 rounded-full whitespace-nowrap transition-colors shadow-sm"
            >
              {claimed ? '✓ Claimed!' : 'Claim your link'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-500 mb-20">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        No Credit Card Required
      </div>

      <div className="relative w-full h-[600px] flex justify-center items-start overflow-hidden">
        <TikTokPhone />
        <InstagramPhone />
        <YouTubePhone />
      </div>
    </main>
  );
};

const App = () => {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --background: #ffffff;
        --foreground: #2a2a2a;
        --primary: #4f46e5;
        --primary-foreground: #ffffff;
        --card: #ffffff;
        --card-foreground: #2a2a2a;
        --popover: #ffffff;
        --popover-foreground: #2a2a2a;
        --secondary: #f4f4f5;
        --secondary-foreground: #18181b;
        --muted: #fbfbfb;
        --muted-foreground: #71717a;
        --accent: #f4f4f5;
        --accent-foreground: #18181b;
        --destructive: #ef4444;
        --destructive-foreground: #ffffff;
        --border: #e4e4e7;
        --input: #e4e4e7;
        --ring: #4f46e5;
        --radius: 0.7rem;
      }
      body {
        font-family: 'Inter', sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    `;
    document.head.appendChild(style);

    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(style);
      document.head.removeChild(link);
    };
  }, []);

  return (
    <Router basename="/">
      <div className="bg-white text-gray-900 min-h-screen flex flex-col overflow-x-hidden w-full">
        <Navbar />
        <HeroSection />
      </div>
    </Router>
  );
};

export default App;