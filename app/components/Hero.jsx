'use client'
import Image from 'next/image'
import { assets } from '../assets/assets'
import { motion } from "framer-motion";


export default function Hero({ heroData, heroCount, setHeroCount, playStatus, setPlayStatus }) {
  const heroColors = {
    0: "text-white text-stroke-dark",
    1: "text-[#650505]",
    2: "text-[#0F3D3E]"
  };
  const heroStrokeColors = {
  0: "text-stroke-dark",
  1: "text-stroke-red",
  2: "text-stroke-white",
};
  const textColor = heroColors[heroCount];
  const strokeColor = heroStrokeColors[heroCount];
  const textVariants = {
    0: {
      initial: { opacity: 0, y: 40 },
      animate: { opacity: 1, y: 0 }
    },
    1: {
      initial: { opacity: 0, x: -60 },
      animate: { opacity: 1, x: 0 }
    },
    2: {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 }
    }
  };

  return (
    <section
      className="
        relative w-full 
        h-[calc(100vh-150px)]   /* FIX: subtract navbar height */
        overflow-hidden 
        px-4 md:px-0
      "
    >

      {/* CENTER TEXT */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.p
          key={heroCount}
          variants={textVariants[heroCount]}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-3xl md:text-6xl lg:text-8xl font-[Firstlove]"
        >
          <span className={`${textColor} ${strokeColor}`}>{heroData.text1}</span>
        </motion.p>

        <motion.p
          key={`${heroCount}-second`}
          variants={textVariants[heroCount]}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-3xl md:text-6xl lg:text-8xl font-[Firstlove] mt-1"
        >
          <span className={`${textColor} ${strokeColor}`}>{heroData.text2}</span>
        </motion.p>

      </div>

      {/* BOTTOM CONTROLS */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-between items-end">

        {/* LEFT — Explore + Dots */}
        <div className="flex flex-col gap-4 pl-4">

          {/* Explore button */}
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border-2 border-[var(--accent)] bg-white/90 cursor-pointer w-fit">
            <p className="text-[var(--accent)] font-medium">Explore the features</p>
            <div className="w-8 h-8 relative">
              <Image src={assets.arrow_btn} alt="arrow" fill style={{ objectFit: 'contain' }} />
            </div>
          </div>

          {/* Dots */}
          <ul className="flex items-center gap-4">
            {[0, 1, 2].map((i) => (
              <li
                key={i}
                onClick={() => setHeroCount(i)}
                className={`w-4 h-4 rounded-full cursor-pointer ${heroCount === i ? 'bg-[var(--accent)]' : 'bg-slate-100'
                  }`}
              />
            ))}
          </ul>
        </div>

        {/* RIGHT — Play Button */}
        <button
          onClick={() => setPlayStatus(!playStatus)}
          className="flex items-center gap-3 pr-4"
        >
          <div className="w-10 h-10 relative">
            <Image
              src={playStatus ? assets.pause : assets.play}
              alt="play"
              fill
              style={{ objectFit: 'contain' }}
            />
          </div>
          <p className="text-[var(--accent)] hidden sm:block">see the video</p>
        </button>

      </div>

    </section>
  )
}
