import { useEffect, useState, useRef } from "react";

export default function SpeedLines() {
  const [lines, setLines] = useState([]);
  const counter = useRef(0);

  useEffect(() => {
    const add = () => {
      const id = counter.current++;
      const line = {
        id, top: Math.random() * 100,
        width: 80 + Math.random() * 200,
        duration: 1.5 + Math.random() * 2,
        delay: 0,
      };
      setLines(prev => [...prev, line]);
      setTimeout(() => setLines(prev => prev.filter(l => l.id !== id)), (line.duration + 0.5) * 1000);
    };
    for (let i = 0; i < 6; i++) setTimeout(add, i * 200);
    const interval = setInterval(add, 350);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="speed-lines-container">
      {lines.map(l => (
        <div key={l.id} className="speed-line" style={{
          top: `${l.top}%`, width: `${l.width}px`,
          animationDuration: `${l.duration}s`, animationDelay: `${l.delay}s`
        }} />
      ))}
    </div>
  );
}