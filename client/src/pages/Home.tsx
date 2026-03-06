import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Typewriter from "typewriter-effect";
import Confetti from "react-confetti";
import { Heart, Sparkles, Mail, Gift, ArrowDownCircle } from "lucide-react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { LoveCounter } from "@/components/LoveCounter";
import { MusicPlayer } from "@/components/MusicPlayer";
import { LetterModal } from "@/components/LetterModal";
import { useMemories } from "@/hooks/use-memories";
import { useLetters } from "@/hooks/use-letters";
import type { Letter } from "@shared/schema";

export default function Home() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [easterEggFound, setEasterEggFound] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  
  // Runaway button state
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesClicks, setYesClicks] = useState(0);
  const [accepted, setAccepted] = useState(false);
  
  const { data: memories, isLoading: loadingMemories } = useMemories();
  const { data: letters, isLoading: loadingLetters } = useLetters();

  const handleNoHover = () => {
    if (accepted) return;
    setNoPos({
      x: Math.random() * 300 - 150,
      y: Math.random() * 300 - 150
    });
  };

  const handleYesClick = () => {
    setYesClicks(prev => prev + 1);
    if (yesClicks >= 0) {
      setAccepted(true);
    }
  };

  // Scroll animations
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  if (!showSurprise) {
    return (
      <div className="min-h-screen gradient-bg flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <FloatingHearts />
        <div className="z-10 max-w-2xl text-center glass-panel p-10 rounded-3xl">
          <div className="h-32 text-3xl md:text-5xl font-display text-pink-600 mb-8 flex items-center justify-center">
            <Typewriter
              options={{
                delay: 50,
                deleteSpeed: 30,
              }}
              onInit={(typewriter) => {
                typewriter
                  .pauseFor(1000)
                  .typeString('Today is a very special day...')
                  .pauseFor(1500)
                  .deleteAll()
                  .typeString('Because the most beautiful person in my life was born.')
                  .start();
              }}
            />
          </div>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 6 }}
            onClick={() => setShowSurprise(true)}
            className="px-8 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-full font-semibold text-lg shadow-xl shadow-pink-300/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto heartbeat"
          >
            <Gift className="w-5 h-5" />
            Open Your Birthday Surprise
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg relative text-rose-900 selection:bg-pink-300">
      <MusicPlayer />
      <FloatingHearts />
      {accepted && <Confetti recycle={false} numberOfPieces={500} colors={['#f472b6', '#fb7185', '#e879f9', '#ffffff']} />}

      {/* --- HERO WISH --- */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="glass-panel p-12 rounded-[3rem] text-center max-w-3xl relative"
        >
          <Sparkles className="absolute top-8 left-8 text-pink-300 w-8 h-8 animate-pulse" />
          <Sparkles className="absolute bottom-8 right-8 text-pink-300 w-8 h-8 animate-pulse" />
          
          <h1 className="text-6xl md:text-8xl font-display text-pink-500 mb-6 text-glow">
            Happy Birthday
            <br />
            <span className="text-4xl md:text-6xl text-rose-400">My Love</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium leading-relaxed text-pink-800">
            You are my happiness, my peace, and my favorite notification. 
            Thank you for being the wonderful person you are.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 animate-bounce text-pink-400 flex flex-col items-center gap-2"
        >
          <span className="text-sm uppercase tracking-widest font-semibold">Scroll Down</span>
          <ArrowDownCircle className="w-8 h-8" />
        </motion.div>
      </section>

      {/* --- LOVE COUNTER --- */}
      <LoveCounter />

      {/* --- MEMORY TIMELINE --- */}
      <section className="py-24 px-6 relative z-10 max-w-5xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-display text-center text-pink-600 mb-16"
        >
          Our Beautiful Journey
        </motion.h2>

        <div className="space-y-16">
          {loadingMemories ? (
            <div className="text-center text-pink-400 animate-pulse">Loading memories...</div>
          ) : (
            memories?.map((memory, index) => (
              <motion.div 
                key={memory.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 p-2 bg-white rounded-xl shadow-lg rotate-1 hover:rotate-0 hover:scale-105 transition-all duration-300">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={memory.imageUrl} 
                    alt={memory.caption}
                    className="w-full h-64 md:h-80 object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="inline-block px-4 py-1 rounded-full bg-pink-100 text-pink-600 font-bold text-sm tracking-wider mb-4">
                    {memory.date}
                  </div>
                  <p className="text-2xl font-display text-pink-900 leading-relaxed">
                    "{memory.caption}"
                  </p>
                  <Heart className="w-6 h-6 text-pink-400 mt-4 fill-pink-100/50" />
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* --- LOVE LETTERS --- */}
      <section className="py-24 px-6 relative z-10 bg-white/20 backdrop-blur-md border-y border-white/40">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-display text-pink-600 mb-6"
          >
            Letters to You
          </motion.h2>
          <p className="text-lg text-pink-800 mb-12">Some things I wrote when I was thinking about you...</p>

          <div className="flex flex-wrap justify-center gap-8">
            {loadingLetters ? (
              <div className="text-pink-400 animate-pulse">Finding letters...</div>
            ) : (
              letters?.map((letter, idx) => (
                <motion.button
                  key={letter.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, type: "spring" }}
                  whileHover={{ y: -10, rotate: -5 }}
                  onClick={() => setSelectedLetter(letter)}
                  className="glass-card p-6 rounded-2xl flex flex-col items-center gap-4 group w-40"
                >
                  <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                    <Mail className="w-8 h-8 text-pink-500" />
                  </div>
                  <span className="font-semibold text-pink-900 text-sm">Open me</span>
                </motion.button>
              ))
            )}
          </div>
        </div>
      </section>

      <LetterModal 
        letter={selectedLetter} 
        isOpen={!!selectedLetter} 
        onClose={() => setSelectedLetter(null)} 
      />

      {/* --- INTERACTIVE QUESTION --- */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-12 rounded-[3rem] text-center max-w-2xl w-full"
        >
          <h2 className="text-4xl md:text-5xl font-display text-pink-600 mb-10">
            {accepted ? "Best decision ever! ❤️" : "Will you always stay with me?"}
          </h2>

          {!accepted ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative h-40">
              <motion.button
                onClick={handleYesClick}
                className="px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-bold text-xl shadow-lg hover:shadow-pink-400/50 z-20"
                animate={{ scale: 1 + (yesClicks * 0.1) }}
                whileTap={{ scale: 0.95 }}
              >
                YES!
              </motion.button>
              
              <motion.button
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                className="px-10 py-4 bg-white text-pink-500 border-2 border-pink-200 rounded-full font-bold text-xl absolute sm:static"
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                No
              </motion.button>
            </div>
          ) : (
             <motion.div 
               initial={{ scale: 0 }} 
               animate={{ scale: 1 }} 
               className="flex justify-center"
             >
               <Heart className="w-32 h-32 text-rose-500 fill-rose-500 heartbeat" />
             </motion.div>
          )}
        </motion.div>
      </section>

      {/* --- FINAL SURPRISE & EASTER EGG --- */}
      <footer className="py-24 px-6 text-center relative z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display text-pink-500 text-glow mb-4">
            Every line of code here was written with love,
            <br/>just for you.
          </h2>
          
          <div className="mt-20">
            {!easterEggFound ? (
              <button 
                onClick={() => setEasterEggFound(true)}
                className="w-4 h-4 rounded-full bg-pink-200/20 hover:bg-pink-300 transition-colors mx-auto block"
                aria-label="Secret button"
              />
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card inline-block p-6 rounded-2xl"
              >
                <p className="text-xl font-display text-pink-700 font-bold">
                  "I promise to keep making memories with you forever." ♾️
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
