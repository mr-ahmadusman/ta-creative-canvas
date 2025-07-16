import { useState, useEffect, useRef } from "react";
import { Code, Database, Settings, Globe, Smartphone, GitBranch } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React.js", level: 90, icon: "⚛️" },
      { name: "JavaScript", level: 85, icon: "🟨" },
      { name: "HTML/CSS", level: 95, icon: "🌐" },
      { name: "Bootstrap", level: 88, icon: "🎨" },
      { name: "Tailwind CSS", level: 85, icon: "💨" },
      { name: "Responsive Design", level: 92, icon: "📱" },
    ]
  },
  {
    title: "Backend Development",
    icon: Database,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Laravel", level: 92, icon: "🔧" },
      { name: "PHP", level: 88, icon: "🐘" },
      { name: "MySQL", level: 85, icon: "🗄️" },
      { name: "RESTful APIs", level: 90, icon: "🔗" },
      { name: "Authentication", level: 87, icon: "🔐" },
      { name: "Database Design", level: 83, icon: "📊" },
    ]
  },
  {
    title: "Tools & Workflow",
    icon: Settings,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "Git & GitHub", level: 88, icon: "🔀" },
      { name: "VS Code", level: 95, icon: "💻" },
      { name: "Postman", level: 85, icon: "📮" },
      { name: "NPM/Composer", level: 80, icon: "📦" },
      { name: "Chrome DevTools", level: 87, icon: "🔍" },
      { name: "Terminal/CLI", level: 82, icon: "⌨️" },
    ]
  }
];

interface SkillBarProps {
  skill: { name: string; level: number; icon: string };
  index: number;
}

function SkillBar({ skill, index }: SkillBarProps) {
  const [animatedLevel, setAnimatedLevel] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            setAnimatedLevel(skill.level);
          }, index * 100);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [skill.level, index]);

  return (
    <div ref={ref} className="skill-item">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{skill.icon}</span>
          <span className="font-medium text-foreground">{skill.name}</span>
        </div>
        <span className="text-sm text-muted-foreground font-bold">
          {isVisible ? animatedLevel : 0}%
        </span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent to-accent-glow rounded-full skill-bar-fill transition-all duration-1000 ease-out"
          style={{ 
            width: `${animatedLevel}%`,
            transform: `translateX(${isVisible ? '0' : '-100%'})` 
          }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-20 relative bg-gradient-subtle">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,_hsl(var(--border))_1px,_transparent_1px),linear-gradient(180deg,_hsl(var(--border))_1px,_transparent_1px)] bg-[size:40px_40px]" />
      </div>
      <div className="absolute top-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Our Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We've mastered a comprehensive tech stack to deliver complete web solutions
            from beautiful frontends to robust backends.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={category.title} 
              className="project-card overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold">{category.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar 
                    key={skill.name} 
                    skill={skill} 
                    index={skillIndex} 
                  />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Skills Showcase */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8 text-foreground">
            Technologies We Love
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              { name: "React", icon: "⚛️", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
              { name: "Laravel", icon: "🔧", color: "bg-red-500/10 text-red-500 border-red-500/20" },
              { name: "MySQL", icon: "🗄️", color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
              { name: "Bootstrap", icon: "🎨", color: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
              { name: "Git", icon: "🔀", color: "bg-gray-500/10 text-gray-500 border-gray-500/20" },
              { name: "VS Code", icon: "💻", color: "bg-blue-600/10 text-blue-600 border-blue-600/20" },
              { name: "Postman", icon: "📮", color: "bg-orange-600/10 text-orange-600 border-orange-600/20" },
              { name: "Tailwind", icon: "💨", color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20" },
            ].map((tech, index) => (
              <div 
                key={tech.name}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 hover:scale-110 hover:shadow-lg ${tech.color}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-lg">{tech.icon}</span>
                <span className="font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}