import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu } from "lucide-react";
import cellStartLogo from "@/assets/dislapharm-logo.png";

export const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-white/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src={cellStartLogo} 
              alt="CellStart by Dislapharm" 
              className="h-12 w-auto"
            />
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-brand-navy">CellStart</div>
              <div className="text-xs text-brand-blue">ChronoNAD+</div>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#benefits" className="text-brand-blue hover:text-brand-navy transition-colors">Benefits</a>
            <a href="#science" className="text-brand-blue hover:text-brand-navy transition-colors">Science</a>
            <a href="#research" className="text-brand-blue hover:text-brand-navy transition-colors">Research</a>
            <a href="#reviews" className="text-brand-blue hover:text-brand-navy transition-colors">Reviews</a>
          </nav>
          
          {/* CTA Section */}
          <div className="flex items-center gap-4">
            <Button variant="outline_brand" size="sm" className="hidden sm:inline-flex">
              <ShoppingCart className="w-4 h-4" />
              Cart
            </Button>
            <Button variant="hero" size="sm">
              Shop Now
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};