const MyApproach = () => {
  const technologies = [
    "Power BI",
    "Python",
    "LLMs",
    "SQL",
    "APIs",
    "Power Automate"
  ];

  return (
    <section id="approach" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary/30 to-background py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-16">
            My Approach
          </h2>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side - Text and Pills */}
            <div className="space-y-10">
              <div className="space-y-6">
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                  Standard reporting only scratches the surface. I design analytical experiences 
                  that adapt to how people think—not how software dictates they should.
                </p>
                
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                  I combine diverse technologies like puzzle pieces—each serving a purpose—to craft 
                  intelligent solutions that don't just display data, but solve real business problems.
                </p>
              </div>

              {/* Technology Pills */}
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech) => (
                  <div
                    key={tech}
                    className="px-5 py-2.5 bg-accent/10 backdrop-blur-sm rounded-full border border-accent/30 hover:bg-accent hover:text-white transition-all duration-300 hover:scale-105"
                  >
                    <span className="font-medium text-sm">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Quote */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-accent/5 to-accent/10 rounded-3xl p-12 md:p-16 border border-accent/20 shadow-xl">
                <div className="absolute -top-6 -left-6 text-accent text-8xl font-serif opacity-20 select-none">
                  "
                </div>
                <blockquote className="relative space-y-8">
                  <p className="text-2xl md:text-3xl italic text-foreground leading-relaxed font-light">
                    It was so easy for you to read because it was so hard for me to write.
                  </p>
                  <footer className="flex items-center gap-3 pt-6 border-t border-accent/20">
                    <div className="h-px flex-1 bg-accent/20" />
                    <p className="text-lg font-medium text-accent">
                      Henry Wadsworth Longfellow
                    </p>
                    <div className="h-px flex-1 bg-accent/20" />
                  </footer>
                </blockquote>
                <div className="absolute -bottom-6 -right-6 text-accent text-8xl font-serif opacity-20 select-none rotate-180">
                  "
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MyApproach;