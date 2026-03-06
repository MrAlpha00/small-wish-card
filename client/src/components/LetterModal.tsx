import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";
import type { Letter } from "@shared/schema";

interface LetterModalProps {
  letter: Letter | null;
  isOpen: boolean;
  onClose: () => void;
}

export function LetterModal({ letter, isOpen, onClose }: LetterModalProps) {
  if (!letter) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-pink-100/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed inset-0 m-auto w-[90vw] max-w-md h-fit max-h-[80vh] bg-[#fdfaf6] rounded-sm shadow-2xl z-50 overflow-hidden flex flex-col"
            style={{
              backgroundImage: `repeating-linear-gradient(transparent, transparent 31px, #fce7f3 31px, #fce7f3 32px)`,
              backgroundAttachment: 'local'
            }}
          >
            <div className="p-4 flex justify-between items-center bg-[#fdfaf6]/90 backdrop-blur-sm border-b border-pink-100">
              <Heart className="text-pink-400 w-5 h-5 fill-current" />
              <button 
                onClick={onClose}
                className="p-2 hover:bg-pink-50 rounded-full transition-colors text-pink-400 hover:text-pink-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8 md:p-10 overflow-y-auto leading-loose text-lg font-medium text-pink-950 font-display">
              <h3 className="text-2xl font-bold mb-6 text-pink-600">{letter.title}</h3>
              <div className="whitespace-pre-wrap">{letter.content}</div>
              
              <div className="mt-8 text-right text-pink-500">
                Forever yours, <br/>❤️
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
