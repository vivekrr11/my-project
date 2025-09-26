import { Zap, Shield, Wrench, Heart, Brain, Activity } from "lucide-react";
import lifestylePeople from "@/assets/lifestyle-people.jpg";
import nadBenefitsInfographic from "@/assets/nad-benefits-infographic.png";

const additionalBenefits = [
  { icon: Heart, title: "Cardiovascular Health", description: "Supports heart function and circulation" },
  { icon: Brain, title: "Cognitive Function", description: "Enhances mental clarity and focus" },
  { icon: Activity, title: "Physical Performance", description: "Improves endurance and recovery" }
];

export const BenefitsSection = () => {
  return (
    <section className="py-20 bg-white" id="benefits">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Is NAD+ Your <span className="gradient-text">Cellular Fuel?</span>
          </h2>
          <p className="text-xl text-brand-blue max-w-3xl mx-auto mb-12">
            Understanding NAD+ and its powerful partner, Resveratrol, reveals the science of cellular energy
          </p>
        </div>

        {/* Real Brand Infographic */}
        <div className="flex justify-center mb-16 animate-fade-in-scale">
          <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-6xl">
            <img 
              src={nadBenefitsInfographic} 
              alt="NAD+ Benefits: Energy Production, DNA Repair, and Cellular Defense" 
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>

        {/* Lifestyle Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <img 
              src={lifestylePeople} 
              alt="Active lifestyle with ChronoNAD+" 
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
          </div>
          
          <div className="animate-slide-in-right space-y-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Restore Your <span className="gradient-text">Cellular Energy</span> and Vitality
              </h3>
              <p className="text-lg text-brand-blue mb-8">
                Feel the difference as your body's natural NAD+ levels are restored. 
                Experience enhanced energy, improved recovery, and renewed vitality.
              </p>
            </div>

            <div className="grid gap-6">
              {additionalBenefits.map((item) => (
                <div key={item.title} className="flex items-center gap-4 p-4 bg-brand-light-blue/20 rounded-xl">
                  <div className="w-10 h-10 bg-gradient-to-br from-brand-navy to-brand-blue rounded-lg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-navy">{item.title}</h4>
                    <p className="text-sm text-brand-blue">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};