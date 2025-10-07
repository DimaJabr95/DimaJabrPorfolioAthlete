import { Button } from "@/components/ui/button";
import { Trophy, Users } from "lucide-react";

interface HeroSectionProps {
  backgroundImage?: string;
  name: string;
  position: string;
  tagline: string;
  stats: {
    ppg: number;
    apg: number;
    clients: number;
  };
}

export default function HeroSection({ backgroundImage, name, position, tagline, stats }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    console.log(`Scroll to ${id} triggered`);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <p className="text-primary text-lg font-semibold mb-2" data-testid="text-position">{position}</p>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-4" data-testid="text-name">{name}</h1>
              <p className="text-xl md:text-2xl text-white/90" data-testid="text-tagline">{tagline}</p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="rounded-full px-8"
                onClick={() => scrollToSection('stats')}
                data-testid="button-view-stats"
              >
                <Trophy className="w-5 h-5 mr-2" />
                View Career Stats
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                onClick={() => scrollToSection('contact')}
                data-testid="button-book-session"
              >
                <Users className="w-5 h-5 mr-2" />
                Book Training Session
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20" data-testid="stat-ppg">
              <p className="text-5xl md:text-6xl font-mono font-bold text-primary mb-2">{stats.ppg}</p>
              <p className="text-white/80 text-sm">PPG</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20" data-testid="stat-apg">
              <p className="text-5xl md:text-6xl font-mono font-bold text-primary mb-2">{stats.apg}</p>
              <p className="text-white/80 text-sm">APG</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/20" data-testid="stat-clients">
              <p className="text-5xl md:text-6xl font-mono font-bold text-primary mb-2">{stats.clients}+</p>
              <p className="text-white/80 text-sm">Clients Trained</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
