import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { T } from "../lib/theme.js";

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Voltar ao topo"
      style={{
        position: "fixed",
        bottom: 88, // acima do botão do Playground (fixo em 20/20)
        right: 20,
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: T.accent,
        color: "#fff",
        border: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: T.shadowLg,
        zIndex: 49,
        transition: "transform 150ms ease, opacity 150ms ease",
      }}
    >
      <ChevronUp size={22} />
    </button>
  );
}
