import { Check, Star, Zap, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Basic",
    tagline: "Get Online",
    description: "Perfect for small businesses getting started with their online presence",
    price: "$499",
    duration: "one-time",
    icon: Star,
    gradient: "from-green-500 to-emerald-500",
    features: [
      "Responsive Website Design",
      "Up to 5 Pages",
      "Contact Form Integration",
      "Basic SEO Setup",
      "Mobile Optimization",
      "1 Month Support",
      "Source Code Included"
    ],
    popular: false
  },
  {
    name: "Standard",
    tagline: "Grow with Code",
    description: "Ideal for growing businesses that need dynamic functionality and user interaction",
    price: "$999",
    duration: "one-time",
    icon: Zap,
    gradient: "from-blue-500 to-purple-600",
    features: [
      "Everything in Basic",
      "User Authentication System",
      "Database Integration",
      "Admin Dashboard",
      "Up to 10 Pages",
      "API Development",
      "3 Months Support",
      "Performance Optimization",
      "Advanced SEO"
    ],
    popular: true
  },
  {
    name: "Premium",
    tagline: "Complete Web Solution",
    description: "Full-scale web application development with advanced features and ongoing support",
    price: "$1999",
    duration: "one-time",
    icon: Rocket,
    gradient: "from-purple-500 to-pink-600",
    features: [
      "Everything in Standard",
      "Custom Web Application",
      "E-commerce Integration",
      "Payment Gateway Setup",
      "Advanced User Roles",
      "Real-time Features",
      "6 Months Support",
      "Performance Monitoring",
      "Security Auditing",
      "Deployment & Hosting Setup"
    ],
    popular: false
  }
];

export function Plans() {
  const handleContactUs = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="plans" className="py-20 relative bg-gradient-to-br from-muted/20 to-accent/5">
      {/* Wave Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute bottom-0 left-0 w-full h-32" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                fill="hsl(var(--accent) / 0.1)"/>
        </svg>
      </div>
      <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-accent/20 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-1/3 left-1/6 w-12 h-12 bg-primary/10 rounded-full blur-lg" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Our Plans
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan for your project. From simple websites to complex web applications,
            we have solutions that scale with your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={plan.name}
              className={`relative project-card transition-all duration-300 ${
                plan.popular 
                  ? 'border-accent shadow-lg scale-105 animate-pulse-glow' 
                  : 'hover:scale-105'
              } animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                {/* Plan Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${plan.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>

                <CardTitle className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </CardTitle>
                
                <div className="text-accent font-semibold mb-2">
                  {plan.tagline}
                </div>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.description}
                </p>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="text-4xl font-bold text-foreground mb-1">
                    {plan.price}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {plan.duration}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Features List */}
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex} 
                      className="flex items-start gap-3"
                    >
                      <div className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-accent" />
                      </div>
                      <span className="text-foreground text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="pt-6">
                  <Button 
                    variant={plan.popular ? "accent" : "outline"}
                    size="lg"
                    className="w-full"
                    onClick={handleContactUs}
                  >
                    Get Started
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Information */}
        <div className="mt-16 text-center">
          <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Need Something Custom?
            </h3>
            <p className="text-muted-foreground mb-6">
              Every project is unique. If none of our plans fit your exact needs, 
              we'd love to discuss a custom solution tailored specifically for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg" onClick={handleContactUs}>
                Contact Us for Custom Quote
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="https://wa.me/your-number" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Guarantee */}
        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-accent" />
              <span>Money-back guarantee</span>
            </div>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-accent" />
              <span>Source code included</span>
            </div>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-accent" />
              <span>Ongoing support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}