import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import handBundleImg from "../assets/hand_bundle.png";

export default function KiteUnit({ kiteImage, index, total }) {
  const kiteRef = useRef(null);
  const [kitePos, setKitePos] = useState({ x: 0, y: 0 });

  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const baseScale = Math.min(screenWidth / 1920, 1);

  // Improved vertical positioning for realism
  const verticalOffset = index * 70 * baseScale;
  const kiteY = screenHeight * 0.22 - verticalOffset;

  // Alternating horizontal positions to simulate depth and spacing
  const kiteX = screenWidth * 0.5 + (index % 2 === 0 ? -250 : 250);

  // Adjusted kite scale to match expected visual proportions
  const kiteScale = Math.max(0.45, 0.7 - index * 0.05);

  // Continuously track kite positions for smooth thread rendering
  useEffect(() => {
    const updatePositions = () => {
      if (kiteRef.current) {
        const rect = kiteRef.current.getBoundingClientRect();
        setKitePos({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }
      requestAnimationFrame(updatePositions);
    };
    updatePositions();
  }, []);

  // Static hand positioning
  const handX = screenWidth * 0.5;
  const handY = screenHeight * 0.88;

  const getThreadPath = () => {
    if (!kitePos.x) return "";
    const midX = (handX + kitePos.x) / 2;
    const midY = (handY + kitePos.y) / 2 + 80 * baseScale;

    return `M ${handX},${handY} Q ${midX},${midY} ${kitePos.x},${kitePos.y}`;
  };

  const threadPath = getThreadPath();

  return (
    <>
      {/* Thread */}
      <svg
        style={{
          position: "absolute",
          width: "100vw",
          height: "100vh",
          top: 0,
          left: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <path
          d={threadPath}
          stroke="#222"
          strokeWidth={1.5}
          fill="none"
          opacity={0.9}
        />
      </svg>

      {/* Kite */}
      <motion.img
        ref={kiteRef}
        src={kiteImage}
        alt="kite"
        style={{
          position: "absolute",
          left: kiteX,
          top: kiteY,
          transform: `translate(-50%, -50%) scale(${kiteScale})`,
          zIndex: 5,
        }}
        animate={{
          x: [-10, 10, -8, 8, -10],
          y: [-6, 6, -4, 4, -6],
          rotate: [-1, 1, -1.5, 1.2, -1],
        }}
        transition={{
          duration: 4 + index * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Hand bundle */}
      <img
        src={handBundleImg}
        alt="hand"
        style={{
          position: "absolute",
          left: handX - 40,
          top: handY - 20,
          width: 80 * baseScale,
          zIndex: 10,
        }}
      />
    </>
  );
}
