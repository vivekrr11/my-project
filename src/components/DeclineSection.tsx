import { Button } from "@/components/ui/button";
import { AlertTriangle, TrendingDown, Clock, ArrowDown } from "lucide-react";
import nadDeclineChart from "@/assets/nad-decline-chart.png";

export const DeclineSection = () => {
  return (
    <section className="py-20 section-gradient" id="research">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 rounded-full px-4 py-2 text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            Critical Discovery
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            NAD+ Declines by Up to <span className="text-red-600">65%</span> Between Ages 30 and 70
          </h2>
          <p className="text-xl text-brand-blue max-w-3xl mx-auto mb-12">
            By middle age, our NAD+ levels can plummet to half of what they were in our youth.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Real Scientific Chart */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl mb-12 animate-fade-in-scale">
            <div className="flex justify-center mb-8">
              <img 
                src={nadDeclineChart} 
                alt="NAD+ decline chart showing 65% reduction from age 30 to 70" 
                className="w-full max-w-4xl h-auto rounded-2xl shadow-lg"
              />
            </div>

            <div className="p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border-l-4 border-red-400">
              <div className="flex items-start gap-4">
                <TrendingDown className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-red-800 mb-2">The Impact of NAD+ Decline</h4>
                  <p className="text-red-700 text-sm leading-relaxed">
                    This decline affects cellular energy production, DNA repair mechanisms, and overall vitality. 
                    The result? Decreased energy, slower recovery, and accelerated aging processes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center animate-fade-in-up">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
              <Clock className="w-16 h-16 text-brand-blue mx-auto mb-6" />
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Don't Wait for <span className="gradient-text">Cellular Decline</span>
              </h3>
              <p className="text-lg text-brand-blue mb-8 max-w-2xl mx-auto">
                ChronoNAD+ is specifically formulated to restore optimal NAD+ levels, 
                helping you reclaim the cellular energy of your younger years.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" className="group">
                  Start Restoring NAD+ Today
                  <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform rotate-45" />
                </Button>
                <Button variant="outline_brand" size="xl">
                  Learn About Our Formula
                </Button>
              </div>
              
              <div className="mt-8 text-xs text-brand-blue/60 italic">
                Source: Massudi et al., PLoS ONE, 2012; Jinfiniti Health Report
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};