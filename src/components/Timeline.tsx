import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const Timeline = () => {
  const experiences = [
    {
      title: "Senior Analyst - Business Information",
      company: "Dubai Airports",
      period: "August 2023 - Present",
      type: "work"
    },
    {
      title: "Business Intelligence Specialist",
      company: "Arla Foods",
      period: "September 2020 - July 2023",
      type: "work"
    },
    {
      title: "Data Processing Specialist",
      company: "Kynetec",
      period: "July 2017 - August 2020",
      type: "work"
    },
    {
      title: "Logistics Specialist",
      company: "Panasonic Energy Poland",
      period: "March 2016 - July 2017",
      type: "work"
    }
  ];

  const education = [
    {
      title: "Master's in Computer Science and Econometrics",
      company: "Poznan University of Economics and Business",
      period: "2016 - 2018",
      type: "education"
    },
    {
      title: "Bachelor's in Supply Chain Management",
      company: "Poznan University of Economics and Business",
      period: "2013 - 2016",
      type: "education"
    }
  ];

  const ExperienceItem = ({ item }) => (
    <div className="group flex gap-6 p-6 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50 hover:border-accent/30 hover:shadow-lg transition-all duration-300">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border-2 border-accent/30 flex items-center justify-center">
          <Briefcase className="h-6 w-6 text-accent" />
        </div>
      </div>
      <div className="flex-1 space-y-2">
        <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
          {item.title}
        </h3>
        <p className="text-base text-muted-foreground font-medium">
          {item.company}
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
          <Calendar className="h-4 w-4" />
          <span>{item.period}</span>
        </div>
      </div>
    </div>
  );

  const EducationItem = ({ item }) => (
    <div className="group flex gap-6 p-6 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50 hover:border-emerald-400/30 hover:shadow-lg transition-all duration-300">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400/20 to-emerald-500/5 border-2 border-emerald-400/30 flex items-center justify-center">
          <GraduationCap className="h-6 w-6 text-emerald-600" />
        </div>
      </div>
      <div className="flex-1 space-y-2">
        <h3 className="text-xl font-semibold text-foreground group-hover:text-emerald-600 transition-colors">
          {item.title}
        </h3>
        <p className="text-base text-muted-foreground font-medium">
          {item.company}
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
          <Calendar className="h-4 w-4" />
          <span>{item.period}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section id="story" className="min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              My Story So Far
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              A journey through data, analytics, and continuous learning
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Professional Experience */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-6 h-6 text-accent" />
                <h3 className="text-2xl font-semibold">Professional Experience</h3>
              </div>
              
              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <ExperienceItem key={index} item={exp} />
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="w-6 h-6 text-emerald-600" />
                <h3 className="text-2xl font-semibold">Education</h3>
              </div>
              
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <EducationItem key={index} item={edu} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;