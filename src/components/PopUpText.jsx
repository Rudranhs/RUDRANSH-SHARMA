import React from 'react';
import { motion } from 'framer-motion';

/**
 * PopUpText component splits text into individual characters.
 * When the user moves their cursor over any letter/word, 
 * the character pops up smoothly with spring physics and a subtle glow.
 */
export default function PopUpText({ 
  text, 
  className = "", 
  letterClassName = "",
  hoverScale = 1.35,
  hoverY = -6
}) {
  if (!text) return null;

  const words = text.split(" ");

  return (
    <span className={`inline-wrap ${className}`}>
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
          {word.split("").map((char, charIdx) => (
            <motion.span
              key={charIdx}
              className={`inline-block transition-colors cursor-default text-inherit ${letterClassName}`}
              whileHover={{
                scale: hoverScale,
                y: hoverY,
                textShadow: "0 0 12px rgba(56, 189, 248, 0.6)",
                transition: { type: "spring", stiffness: 500, damping: 12 }
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}
