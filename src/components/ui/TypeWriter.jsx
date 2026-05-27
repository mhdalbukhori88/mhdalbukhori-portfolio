import React, { useState, useEffect } from 'react';

export default function TypeWriter({ 
  words = [], 
  speed = 100, 
  deleteSpeed = 50, 
  delay = 2000 
}) {
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    let timer;
    const currentWord = words[currentWordIdx];

    if (isDeleting) {
      // Backspacing text
      timer = setTimeout(() => {
        setCurrentText(currentWord.substring(0, currentText.length - 1));
      }, deleteSpeed);
    } else {
      // Typing text
      timer = setTimeout(() => {
        setCurrentText(currentWord.substring(0, currentText.length + 1));
      }, speed);
    }

    // Transition flags
    if (!isDeleting && currentText === currentWord) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIdx((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx, words, speed, deleteSpeed, delay]);

  return (
    <span className="inline-block relative">
      <span className="text-slate-900 dark:text-white font-heading font-bold">
        {currentText}
      </span>
      <span className="text-accent ml-0.5 animate-pulse font-normal">|</span>
    </span>
  );
}
