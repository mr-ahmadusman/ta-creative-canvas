import { useState, useRef } from "react";
import { ExternalLink, Github, Code, Palette, Database, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A complete e-commerce solution with user authentication, payment integration, and admin dashboard. Built with modern technologies for optimal performance.",
    image: "🛒",
    technologies: ["React", "Laravel", "MySQL", "Bootstrap"],
    category: "Full-Stack",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    gradient: "from-blue-500 to-purple-600"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, team collaboration features, and progress tracking.",
    image: "📋",
    technologies: ["React", "Laravel", "MySQL"],
    category: "Full-Stack", 
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    gradient: "from-green-500 to-blue-500"
  },
  {
    id: 3,
    title: "Restaurant Website",
    description: "Modern restaurant website with online reservation system, menu display, and contact integration.",
    image: "🍽️",
    technologies: ["React", "Bootstrap", "Laravel"],
    category: "Frontend",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
    gradient: "from-orange-500 to-red-500"
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "Feature-rich blogging platform with content management, user authentication, and commenting system.",
    image: "📝",
    technologies: ["Laravel", "MySQL", "Bootstrap"],
    category: "Backend",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "Responsive portfolio website showcasing creative design and smooth animations with modern UI/UX principles.",
    image: "🎨",
    technologies: ["React", "Tailwind", "Bootstrap"],
    category: "Frontend",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
    gradient: "from-cyan-500 to-blue-500"
  },
  {
    id: 6,
    title: "API Management System",
    description: "Comprehensive API management system with authentication, rate limiting, and documentation generation.",
    image: "🔗",
    technologies: ["Laravel", "MySQL", "Postman"],
    category: "Backend",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
    gradient: "from-indigo-500 to-purple-500"
  }
];

const filters = [
  { name: "All", value: "all" },
  { name: "Full-Stack", value: "Full-Stack" },
  { name: "Frontend", value: "Frontend" },
  { name: "Backend", value: "Backend" },
  { name: "React", value: "React" },
  { name: "Laravel", value: "Laravel" },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredProjects = projects.filter(project => {
    if (activeFilter === "all") return true;
    return project.category === activeFilter || project.technologies.includes(activeFilter);
  });

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Hexagon Pattern Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="hexagons" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <polygon points="10,1 18,6 18,14 10,19 2,14 2,6" fill="none" stroke="hsl(var(--accent))" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexagons)" />
        </svg>
      </div>
      <div className="absolute top-20 left-20 w-20 h-20 bg-accent/10 rounded-xl blur-xl rotate-45" />
      <div className="absolute bottom-20 right-20 w-28 h-28 bg-primary/5 rounded-full blur-2xl" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Our Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of web applications and discover the quality and creativity 
            we bring to every project.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.value}
              variant={activeFilter === filter.value ? "accent" : "ghost"}
              size="sm"
              onClick={() => setActiveFilter(filter.value)}
              className="transition-all duration-300"
            >
              {filter.name}
            </Button>
          ))}
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-2">
            <Code className="w-6 h-6 text-accent" />
            Featured Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.filter(p => p.featured).map((project, index) => (
              <Card 
                key={project.id} 
                className={`project-card overflow-hidden group ${
                  index === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right'
                }`}
              >
                <CardContent className="p-0">
                  {/* Project Image */}
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <div className="text-6xl opacity-80">{project.image}</div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
                  </div>
                  
                  {/* Project Content */}
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-foreground mb-2">
                      {project.title}
                    </h4>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded border border-accent/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {/* Project Links */}
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                      <Button variant="ghost" size="sm" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Projects - Horizontal Scroll */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Palette className="w-6 h-6 text-accent" />
              All Projects
            </h3>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => scroll("left")}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => scroll("right")}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar"
            style={{ scrollbarWidth: 'thin' }}
          >
            {filteredProjects.map((project, index) => (
              <Card 
                key={project.id} 
                className="project-card min-w-80 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  {/* Project Image */}
                  <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <div className="text-5xl opacity-80">{project.image}</div>
                  </div>
                  
                  {/* Project Content */}
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-foreground mb-2">
                      {project.title}
                    </h4>
                    <p className="text-muted-foreground mb-4 text-sm line-clamp-2">
                      {project.description}
                    </p>
                    
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span 
                          key={tech}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded border border-accent/20"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                    
                    {/* Project Links */}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Demo
                        </a>
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-3 h-3 mr-1" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}