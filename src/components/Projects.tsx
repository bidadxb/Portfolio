import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import airportImage from "@/assets/Airport Operations Portal.png";
import PassengerInsightsImage from "@/assets/Passenger-Insights.png";
import AIImage from "@/assets/AI.png";
import BIImage from "@/assets/BI Initatives.png";
import Training from "@/assets/training.jpg";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Airport Operations Analytics Platform",
      description: "Centralized real-time platform delivering critical operational KPIs to C-suite and senior leadership across all airport performance areas.",
      image: airportImage,
      technologies: ["Power BI", "Python", "LLM", "APIs", "MS Azure", "JavaScript"],
      outcome: "Critical KPIs integration with live passenger feedback",
      details: `Led the design and development of a comprehensive analytics platform that provides executive-level visibility into all critical airport operations.

Key Features:
- Real-time KPI monitoring across all operational areas
- Executive dashboards with drill-down capabilities
- Automated alert systems for critical metrics
- Integration with multiple data sources
- Mobile-responsive design for on-the-go access

Impact:
The platform has become the primary tool for C-suite decision-making, enabling faster response times to operational challenges and improving overall airport efficiency.`,
    },
    {
      title: "Passenger Insights & Market Research",
      description: "Automated platform analyzing customer feedback from Dubai International and competitor airports. Replaced vendor solutions with cost-effective internal system.",
      image: PassengerInsightsImage,
      technologies: ["Power BI", "Python", "LLM API", "Google Maps API"],
      outcome: "Automated insights with 70% cost reduction",
      details: `The solution aims to analyze and monitor passenger sentiments based on Google Reviews related to airport concessions. These reviews are processed using a Language Model (LLM) according to predefined business logic, categorizing them into key topics such as Courtesy of Staff, Prices, Service Quality, Cleanliness, Ambiance, Passenger Experience, and more.

Technologies Used:
- Python - API connection and web scraping
- Power BI - Reporting
- LLM API - Used for text analysis and AI-driven insights

Key Features:
- Topic Detection and Trend Analysis: Identify and categorize trending topics and themes in social media discussions related to the brand or industry.
- Qualitative Insights: Summarized pain points and positive highlights
- Sentiment & Topic Analysis: Categorization of reviews into key themes (e.g., cleanliness, staff, wait times) using AI models.

Project Goals:
- Centralize and categorize passenger feedback across all locations and main competitors
- Enable real-time tracking of performance metrics, sentiment trends, and contextual factors
- Optimize decision-making through integrated passenger feedback analytics

Impact:
- Enhanced Monitoring: Systematic tracking of passenger experience across key touchpoints
- Data-Driven Decisions: Actionable insights for improving services based on real passenger sentiment
- Contextual Understanding: Linking disruptions or operational factors to passenger feedback trends`,
    },
    {
      title: "Enterprise AI & LLM Integration",
      description: "Led AI adoption initiatives embedding large language models across data infrastructure to enhance analytical capabilities enterprise-wide.",
      image: AIImage,
      technologies: ["LLM", "Python"],
      outcome: "Organization-wide AI integration with team upskilling programs",
      details: `Spearheaded the integration of AI and large language models into the existing analytics infrastructure.

Key Initiatives:
- Enable seamless interaction through natural language processing for querying document contents and answering user inquiries.
- Develop a chatbot capable of summarizing and retrieving key insights from a wide range of documents related to sustainability and aviation strategy.
- Provide quick access to synthesized information to support decision-making and research efforts.
- Team training and upskilling programs

Impact:
Improved the way how the organization interacts with data, making analytics accessible to non-technical users and significantly reducing time-to-insight.`,
    },
    {
      title: "BI Organizational Development",
      description: "End-to-end solutions for CRM, Commercial and Financial Teams. Replaced manual workflows with automated solutions.",
      image: BIImage,
      technologies: ["Power BI", "Power Automate", "Python"],
      outcome: "Optimized operations with automated regulatory compliance",
      details: `Developed comprehensive automation solutions across multiple business functions.

Key Solutions:
- CRM data integration and visualization
- Financial & Commercial reporting automation
- Workflow automation using Power Automate
- Lost & Found systems enhancement 

Impact:
Eliminated manual reporting processes, reduced errors, and ensured consistent compliance with regulatory requirements while freeing up team capacity for strategic work.`,
    },
    {
      title: "UX & UI Development",
      description: "Design and development of periodical reports including annual and quarterly publications, alongside comprehensive design guidelines.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      technologies: ["Power BI", "Figma", "Design Systems"],
      outcome: "Consistent design language across all reporting platforms",
      details: `Led the creation of comprehensive design systems and periodical reports that ensure consistency and quality across all analytics deliverables.

Key Deliverables:
- Annual Reports: Executive-level comprehensive performance summaries
- Quarterly Reports: Strategic insights and trend analysis
- Design Guidelines: Enterprise-wide standards for BI development
- UI/UX Templates: Reusable components for rapid development

Impact:
Established a unified design language that improved report consistency, reduced development time, and enhanced user satisfaction across all analytics products.`,
    },
    {
      title: "People & Skills Development",
      description: "Regular training programs in Power BI, Data Engineering, and Data Science to build organizational analytics capabilities.",
      image: Training,
      technologies: ["Power BI", "Python", "SQL", "AI"],
      outcome: "Upskilled 50+ team members across analytics domains",
      details: `Designed and delivered comprehensive training programs to build analytical capabilities across the organization.

Training Programs:
- Power BI: From fundamentals to advanced DAX and data modeling
- Data Engineering: ETL processes, data pipelines, and Azure services
- Data Science: Python, statistical analysis, and machine learning

`,
    },
  ];

  return (
    <>
      <section id="projects" className="min-h-screen py-20 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Header */}
            <div className="text-center mb-16 space-y-4 animate-fade-in">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Featured Projects
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Real-world solutions driving business transformation
              </p>
            </div>
            
            {/* Projects Grid */}
            <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
              {projects.map((project, index) => (
                <div 
                  key={project.title}
                  className="animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => setSelectedProject(index)}
                >
                  <ProjectCard {...project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <ProjectModal
          isOpen={selectedProject !== null}
          onClose={() => setSelectedProject(null)}
          project={projects[selectedProject]}
        />
      )}
    </>
  );
};

export default Projects;