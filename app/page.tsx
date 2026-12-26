 "use client";
import SplitText from "@/components/ui/SplitText";
import { motion } from "framer-motion";
export default function Home() {
  return (
    <main>
      <SplitText
        text="Welcome to Your AI Assistant"
        className="text-5xl font-bold"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        color="currentColor"
        accentColor="currentColor"
        onLetterAnimationComplete={() => {}}
      />
    </main>
  );
}
