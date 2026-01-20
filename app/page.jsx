'use client';
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Background from "./components/Background";
import Hero from "./components/Hero";

export default function Home() {

  const heroData = [
    { text1: "Made with Love", text2: "Baked to perfection" },
    { text1: "Sweet at heart", text2: "perfect in every bite" },
    { text1: "Can't resist it?", text2: "Give in to the craving" },
  ];

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  // ✔ Auto-slide every 3 seconds — same as your React code
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((count) => (count === 2 ? 0 : count + 1));
    }, 3000);

    return () => clearInterval(interval); // cleanup to avoid multiple intervals
  }, []);

  return (
    <main className="min-h-screen relative overflow-hidden">
      <Navbar />

      <Background playStatus={playStatus} heroCount={heroCount} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <Hero
          heroData={heroData[heroCount]}
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          playStatus={playStatus}
          setPlayStatus={setPlayStatus}
        />
      </div>
    </main>
  );
}
