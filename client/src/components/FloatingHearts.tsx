import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export function FloatingHearts() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Create initial set of floating hearts
    const newParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100 + 100, // start below screen
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-pink-300/40"
          initial={{ 
            left: `${p.x}vw`, 
            top: `${p.y}vh`,
            opacity: 0,
            scale: 0
          }}
          animate={{ 
            top: "-10vh",
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0.5],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Heart 
            size={p.size} 
            fill="currentColor" 
            weight="fill"
            className="drop-shadow-sm" 
          />
        </motion.div>
      ))}
    </div>
  );
}
