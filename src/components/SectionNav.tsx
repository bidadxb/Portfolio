import { useState, useEffect } from "react";

const SectionNav = () => {
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    { id: "about", label: "About" },
    { id: "approach", label: "Approach" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const main = document.querySelector('main');
      if (!main) return;

      const scrollPosition = main.scrollTop;
      const windowHeight = window.innerHeight;
      const currentIndex = Math.round(scrollPosition / windowHeight);
      
      setActiveSection(currentIndex);
    };

    const main = document.querySelector('main');
    if (main) {
      main.addEventListener('scroll', handleScroll);
      return () => main.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scrollToSection = (index: number) => {
    const main = document.querySelector('main');
    if (main) {
      main.scrollTo({
        top: index * window.innerHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {sections.map((section, index) => (
        <button
          key={section.id}
          onClick={() => scrollToSection(index)}
          className="group relative"
          aria-label={`Go to ${section.label}`}
        >
          <div
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === index
                ? 'bg-accent scale-125'
                : 'bg-border hover:bg-accent/50'
            }`}
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 bg-accent text-white px-3 py-1 rounded text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            {section.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default SectionNav;