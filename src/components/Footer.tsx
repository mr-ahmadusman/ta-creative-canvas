import { Heart, Code, Coffee } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-6">
          {/* Logo and Tagline */}
          <div>
            <div className="text-3xl font-bold gradient-text mb-2">TA</div>
            <p className="text-muted-foreground">
              Crafting digital experiences with passion and precision
            </p>
          </div>

          {/* Built with Love */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>by</span>
            <span className="font-semibold text-accent">Talha & Ahmad</span>
          </div>

          {/* Tech Stack */}
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Code className="w-4 h-4" />
              <span>React</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded" />
              <span>Tailwind CSS</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-1">
              <Coffee className="w-4 h-4" />
              <span>Lots of Coffee</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-border/30">
            <p className="text-sm text-muted-foreground">
              © {currentYear} TA Development Team. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}