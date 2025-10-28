import { X } from "lucide-react";

const ProjectModal = ({ isOpen, onClose, project }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-background rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-accent hover:text-white transition-all duration-300"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Smaller Image */}
        <div className="relative h-48 md:h-56 overflow-hidden rounded-t-2xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8 md:p-12 space-y-6">
          <div className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium border border-accent/20">
            {project.role}
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {project.title}
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            {project.description}
          </p>

          <div className="p-4 bg-accent/5 rounded-xl border border-accent/20">
            <h3 className="text-sm font-semibold text-accent mb-2">Outcome</h3>
            <p className="text-foreground">{project.outcome}</p>
          </div>

          {project.details && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Project Details</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.details}
              </p>
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium border border-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;