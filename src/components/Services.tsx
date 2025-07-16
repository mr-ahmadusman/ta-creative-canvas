import { ArrowRight, Code, Database, Globe, Palette, Search, Shield, Smartphone, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies like React and Laravel.",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Cross-browser Compatible"],
    gradient: "from-blue-500 to-cyan-500",
    delay: "0s"
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Beautiful, responsive designs that look perfect on all devices and screen sizes.",
    features: ["Mobile Optimized", "Touch Friendly", "App-like Experience", "Progressive Web Apps"],
    gradient: "from-purple-500 to-pink-500",
    delay: "0.1s"
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Robust server-side solutions with secure APIs, database design, and authentication.",
    features: ["RESTful APIs", "Database Design", "User Authentication", "Data Security"],
    gradient: "from-green-500 to-emerald-500",
    delay: "0.2s"
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast websites with optimized code, caching, and performance monitoring.",
    features: ["Speed Optimization", "Code Splitting", "Lazy Loading", "Performance Analytics"],
    gradient: "from-yellow-500 to-orange-500",
    delay: "0.3s"
  },
  {
    icon: Shield,
    title: "Security & Maintenance",
    description: "Secure applications with regular updates, monitoring, and ongoing support.",
    features: ["Security Audits", "Regular Updates", "Backup Solutions", "24/7 Monitoring"],
    gradient: "from-red-500 to-pink-500",
    delay: "0.4s"
  },
  {
    icon: Search,
    title: "SEO & Analytics",
    description: "Search engine optimization and detailed analytics to grow your online presence.",
    features: ["SEO Optimization", "Google Analytics", "Performance Tracking", "Conversion Optimization"],
    gradient: "from-indigo-500 to-purple-500",
    delay: "0.5s"
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--accent))_1px,_transparent_1px)] bg-[length:50px_50px]" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-6">
            <Code className="w-4 h-4" />
            Client Services
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            What We <span className="gradient-text">Deliver</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From concept to deployment, we provide comprehensive web development services 
            that help businesses thrive in the digital world.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group relative overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl animate-fade-in-up"
              style={{ animationDelay: service.delay }}
            >
              {/* Gradient Border */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} 
                   style={{ padding: '1px' }}>
                <div className="w-full h-full bg-card rounded-lg" />
              </div>
              
              <CardHeader className="relative z-10 pb-4">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative z-10 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant="ghost" 
                  className="w-full mt-6 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="glass-card max-w-4xl mx-auto p-8 rounded-2xl">
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your ideas and create something amazing together. 
              We're here to turn your vision into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="accent" 
                size="lg"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Our Work
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}