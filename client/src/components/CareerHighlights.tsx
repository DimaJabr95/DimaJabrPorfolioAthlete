import { Card } from "@/components/ui/card";
import { Trophy, Award, Target } from "lucide-react";

interface Achievement {
  year: string;
  title: string;
  description: string;
}

interface CareerHighlightsProps {
  achievements: Achievement[];
  featureImage?: string;
  careerStats: {
    gamesPlayed: number;
    totalPoints: number;
    championships: number;
  };
}

export default function CareerHighlights({ achievements, featureImage, careerStats }: CareerHighlightsProps) {
  return (
    <section id="career" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-career-title">Career Highlights</h2>
          <p className="text-lg text-muted-foreground">A journey of dedication, excellence, and championship glory</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <Card className="p-8 text-center" data-testid="card-stat-games">
            <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="text-5xl font-mono font-bold mb-2">{careerStats.gamesPlayed}</p>
            <p className="text-muted-foreground">Games Played</p>
          </Card>
          <Card className="p-8 text-center" data-testid="card-stat-points">
            <Target className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="text-5xl font-mono font-bold mb-2">{careerStats.totalPoints.toLocaleString()}</p>
            <p className="text-muted-foreground">Career Points</p>
          </Card>
          <Card className="p-8 text-center" data-testid="card-stat-championships">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="text-5xl font-mono font-bold mb-2">{careerStats.championships}</p>
            <p className="text-muted-foreground">Championships</p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-primary pb-8 last:pb-0" data-testid={`achievement-${index}`}>
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                <p className="text-sm font-mono text-primary mb-2">{achievement.year}</p>
                <h3 className="text-2xl font-bold mb-2">{achievement.title}</h3>
                <p className="text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </div>
          
          {featureImage && (
            <div className="rounded-2xl overflow-hidden h-full min-h-[400px]">
              <img 
                src={featureImage} 
                alt="Career Achievement" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                data-testid="img-career-feature"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
