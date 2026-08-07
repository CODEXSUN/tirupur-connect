import { motion } from "framer-motion";

const threadColors = [
  "#B58A42",
  "#d4a853",
  "#88837d",
  "#b5b0a8",
  "#2d5a27",
  "#0c0c0e"
];

function generateThreads(count: number) {
  const threads = [];
  for (let i = 0; i < count; i++) {
    const startX = 20 + Math.random() * 60;
    const startY = 80 + Math.random() * 15;
    const midX = 30 + Math.random() * 40;
    const midY = 30 + Math.random() * 40;
    const endX = 30 + Math.random() * 40;
    const endY = 5 + Math.random() * 15;
    threads.push({
      d: `M${startX},${startY} Q${midX},${midY} ${endX},${endY}`,
      color: threadColors[i % threadColors.length],
      delay: i * 0.08,
      width: 0.5 + Math.random() * 1
    });
  }
  return threads;
}

const threads = generateThreads(48);

interface TextileSculptureProps {
  className?: string;
}

export function TextileSculpture({ className }: TextileSculptureProps) {
  return (
    <div className={className}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {threads.map((t, i) => (
          <motion.path
            key={i}
            d={t.d}
            stroke={t.color}
            strokeWidth={t.width}
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{
              pathLength: { duration: 2.5, delay: t.delay, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.8, delay: t.delay }
            }}
          />
        ))}
        <motion.circle
          cx="50"
          cy="50"
          r="3"
          fill="#B58A42"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
        />
      </svg>
    </div>
  );
}
