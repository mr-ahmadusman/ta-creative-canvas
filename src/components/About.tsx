import { Calendar, Code, Database, Globe, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const developers = [
  {
    name: "Ahmad Usman",
    role: "Full-Stack Developer",
    avatar: "AU",
    skills: ["React", "Laravel", "Bootstrap", "MySQL"],
    timeline: [
      { year: "2022", event: "Started Frontend Development", icon: Code },
      { year: "2023", event: "Mastered React & Bootstrap", icon: Globe },
      { year: "2023", event: "Backend Development with Laravel", icon: Database },
      { year: "2024", event: "Full-Stack Expert", icon: GraduationCap },
    ],
    gradient: "from-blue-500 to-purple-600"
  },
  {
    name: "Talha Asraf",
    role: "Full-Stack Developer", 
    avatar: "TA",
    skills: ["React", "Laravel", "Bootstrap", "MySQL"],
    timeline: [
      { year: "2022", event: "Frontend Development Journey", icon: Code },
      { year: "2023", event: "React & Bootstrap Expertise", icon: Globe },
      { year: "2023", event: "Laravel Backend Development", icon: Database },
      { year: "2024", event: "Full-Stack Specialist", icon: GraduationCap },
    ],
    gradient: "from-purple-500 to-pink-600"
  }
];

export function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden bg-muted/30">
      {/* Diagonal Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent transform -skew-y-2 scale-110" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/10 to-transparent" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            About Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are two passionate developers who came together to create amazing web experiences.
            Meet the team behind TA.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {developers.map((dev, index) => (
            <Card 
              key={dev.name} 
              className={`project-card p-8 ${index === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right'}`}
            >
              <CardContent className="p-0">
                {/* Profile Header */}
                <div className="flex items-center gap-6 mb-8">
                  <div className={`w-20 h-20 bg-gradient-to-br ${dev.gradient} rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
                    {dev.avatar}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">
                      {dev.name}
                    </h3>
                    <p className="text-accent font-medium mb-3">{dev.role}</p>
                    <div className="flex flex-wrap gap-2">
                      {dev.skills.map((skill) => (
                        <span 
                          key={skill}
                          className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-accent" />
                    Learning Journey
                  </h4>
                  
                  <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-accent to-accent/20" />
                    
                    {dev.timeline.map((item, timelineIndex) => (
                      <div key={timelineIndex} className="relative flex items-start gap-4 pb-6">
                        {/* Timeline Dot */}
                        <div className="relative z-10 w-12 h-12 bg-accent/10 border-2 border-accent rounded-xl flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-accent" />
                        </div>
                        
                        {/* Timeline Content */}
                        <div className="flex-1 pt-2">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-bold text-accent bg-accent/10 px-2 py-1 rounded">
                              {item.year}
                            </span>
                          </div>
                          <p className="text-foreground font-medium">{item.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Years Experience", value: "2+", icon: Calendar },
            { label: "Projects Completed", value: "20+", icon: Code },
            { label: "Technologies", value: "8+", icon: Globe },
            { label: "Happy Clients", value: "15+", icon: GraduationCap },
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}