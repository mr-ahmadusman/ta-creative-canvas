import { ArrowRight, Code, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-subtle/50" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute top-1/4 left-1/4 w-8 h-8 border border-accent/30 rotate-45 animate-spin" style={{ animationDuration: "20s" }} />
      <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-accent/20 rounded-full animate-bounce" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/6 w-4 h-4 bg-primary/30 transform rotate-45" style={{ animation: "float 4s ease-in-out infinite" }} />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Greeting */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in-up">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Code className="w-5 h-5" />
              <span className="text-sm font-medium">Full-Stack Developers</span>
            </div>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-2 text-muted-foreground">
              <Palette className="w-5 h-5" />
              <span className="text-sm font-medium">Creative Solutions</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up text-shadow-lg">
            Hello, we are{" "}
            <span className="gradient-text">TA</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 animate-fade-in-up max-w-3xl mx-auto leading-relaxed">
            We build beautiful & scalable web solutions that bring your ideas to life.
            <br />
            <span className="text-accent font-medium">Talha & Ahmad</span> - Your dedicated development team.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up">
            <Button 
              variant="accent" 
              size="xl"
              onClick={scrollToProjects}
              className="group"
            >
              Explore Our Work
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="glass" 
              size="xl"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </Button>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-accent rounded-full float opacity-60" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-primary rounded-full float opacity-40" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-accent rounded-full float opacity-50" style={{ animationDelay: "2s" }} />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}