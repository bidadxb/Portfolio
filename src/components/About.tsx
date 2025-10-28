import { Button } from "@/components/ui/button";
import { Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => {
  return (
    <section id="about" className="h-screen flex items-center justify-center snap-start snap-always">
      {/* Subtle gradient background - replaces particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/3 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          
          {/* Hero Section - Simplified */}
          <div className="grid lg:grid-cols-[1fr,auto] gap-12 items-center animate-fade-in">
            <div className="space-y-8 max-w-2xl">
              <div className="space-y-5">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                  <span className="text-foreground">Jakub Gromadzki</span>
                </h1>
                <div className="space-y-3">
                  <p className="text-2xl md:text-3xl text-accent font-semibold">
                    Business Intelligence Expert
                  </p>
                  <p className="text-lg md:text-xl text-muted-foreground">
                    Specializing in enterprise analytics and Business Intelligence
              
                  </p>
                </div>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                10+ years designing data solutions that people actually want to use—across Aviation, FMCG, and Supply Chain.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:bg-accent/90 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                >
                  <span>My Projects</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-background border-2 border-accent/30 text-foreground rounded-xl font-semibold hover:bg-accent/5 hover:border-accent/50 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                >
                  <span>My Skills</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              <div className="pt-6 space-y-4 border-t border-border/30">
                <div>
                  <p className="font-medium text-foreground">Master's in Computer Science and Econometrics</p>
                  <p className="text-sm text-muted-foreground">Poznan University of Economics and Business • 2016-2018</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Bachelor's in Supply Chain Management</p>
                  <p className="text-sm text-muted-foreground">Poznan University of Economics and Business • 2013-2016</p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <a 
                  href="https://www.linkedin.com/in/jakub-gromadzki-222965143/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-xl transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
                <a 
                  href="mailto:jk.gromadzki@gmail.com"
                  className="p-3 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-xl transition-all duration-300 hover:scale-110"
                  aria-label="Email Contact"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* Profile Photo - Improved styling */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-br from-accent/40 to-accent/10 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="relative">
                  <img 
                    src={profilePhoto} 
                    alt="Jakub Gromadzki" 
                    className="relative rounded-3xl shadow-2xl w-80 h-80 md:w-96 md:h-96 object-cover ring-2 ring-accent/20 group-hover:ring-accent/40 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;