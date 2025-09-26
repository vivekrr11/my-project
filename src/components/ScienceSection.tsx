import { Button } from "@/components/ui/button";
import { TrendingUp, Beaker, ChevronRight } from "lucide-react";
import advantageChart from "@/assets/advantage-chart.jpg";

export const ScienceSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-brand-light-blue/30" id="science">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-brand-navy/5 rounded-full px-4 py-2 text-brand-navy text-sm font-medium mb-4">
            <Beaker className="w-4 h-4" />
            The Science Behind NAD+
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The <span className="gradient-text">1.7x Advantage</span>
          </h2>
          <p className="text-xl text-brand-blue max-w-3xl mx-auto">
            Research shows that combining NAD+ with Resveratrol can boost NAD+ levels in our body up to 
            <strong> 1.7x higher</strong> than using NAD+ alone.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Real Scientific Chart */}
          <div className="animate-fade-in-scale">
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-brand-navy mb-8 text-center">
                Increase in NAD+ in Key Tissues*
              </h3>
              
              <div className="flex justify-center mb-8">
                <img 
                  src={advantageChart} 
                  alt="NAD+ with Resveratrol shows 180% increase vs 100% with NAD+ alone" 
                  className="w-full max-w-md h-auto rounded-lg"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-100 rounded-lg">
                  <div className="text-2xl font-bold text-gray-600 mb-1">100%</div>
                  <div className="text-sm text-brand-blue">NAD+ Alone</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-brand-navy to-brand-blue text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">180%</div>
                  <div className="text-sm">NAD+ with Resveratrol</div>
                </div>
              </div>
              
              <div className="p-4 bg-brand-light-blue/20 rounded-lg">
                <p className="text-sm text-brand-blue italic text-center">
                  *Source: Jiang et al., Pharmacology Research & Perspectives, 2022
                </p>
              </div>
            </div>
          </div>

          {/* How They Work Together */}
          <div className="animate-slide-in-right">
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold mb-4">How They Work Together</h3>
                <p className="text-lg text-brand-blue mb-6">
                  The synergistic relationship between NAD+ and Resveratrol creates a powerful 
                  compound effect that enhances cellular health and defense mechanisms.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-lg">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-navy to-brand-blue rounded-lg flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-brand-navy mb-2">Enhanced Absorption</h4>
                    <p className="text-brand-blue">Resveratrol improves the bioavailability of NAD+ precursors</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-lg">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-navy to-brand-blue rounded-lg flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-brand-navy mb-2">Cellular Protection</h4>
                    <p className="text-brand-blue">Antioxidant properties protect NAD+ from degradation</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-lg">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-navy to-brand-blue rounded-lg flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-brand-navy mb-2">Amplified Results</h4>
                    <p className="text-brand-blue">Synergistic activation of longevity pathways</p>
                  </div>
                </div>
              </div>

              <Button variant="cta" size="lg" className="w-full">
                Discover The Formula
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};