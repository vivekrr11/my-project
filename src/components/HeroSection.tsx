import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Activity } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import productImage from "@/assets/chrononad-product-real.png";

export const HeroSection = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(0, 47, 92, 0.9), rgba(0, 87, 166, 0.8)), url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Column */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/90 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Clinically Backed Formula
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Unlock Your
              <span className="block gradient-text bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent">
                Cellular Fuel
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              ChronoNAD+ restores your body's natural energy at the cellular level. 
              As NAD+ levels decline with age, reclaim your vitality with our scientifically-backed formula.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button variant="hero" size="xl" className="group">
                Fuel My Cells
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline_brand" size="xl" className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white hover:text-brand-navy">
                Learn More
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span className="text-sm">FDA Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                <span className="text-sm">Clinically Tested</span>
              </div>
            </div>
          </div>
          
          {/* Real Product Image Column */}
          <div className="flex justify-center lg:justify-end animate-fade-in-scale">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl transform scale-150"></div>
              <img 
                src={productImage} 
                alt="ChronoNAD+ Premium Supplement by CellStart" 
                className="relative z-10 w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain drop-shadow-2xl"
              />
              
              {/* Floating Elements */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-xl">
                <div className="text-brand-navy font-semibold text-sm">1.7x</div>
                <div className="text-xs text-brand-blue">More Effective</div>
              </div>
              
              <div className="absolute bottom-8 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-xl">
                <div className="text-brand-navy font-semibold text-sm">65%</div>
                <div className="text-xs text-brand-blue">NAD+ Decline</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};