import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Target, Zap, Clock, DollarSign } from "lucide-react";

interface TrainingProgram {
  title: string;
  description: string;
  duration: string;
  price: string;
  icon: 'performance' | 'strength' | 'skills';
}

interface TrainingServicesProps {
  programs: TrainingProgram[];
}

const iconMap = {
  performance: Zap,
  strength: Dumbbell,
  skills: Target,
};

export default function TrainingServices({ programs }: TrainingServicesProps) {
  const handleBooking = (program: string) => {
    console.log(`Booking request for: ${program}`);
  };

  return (
    <section id="training" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-training-title">Training Programs</h2>
          <p className="text-lg text-muted-foreground">Personalized coaching designed to elevate your athletic performance</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const Icon = iconMap[program.icon];
            return (
              <Card key={index} className="flex flex-col" data-testid={`card-program-${index}`}>
                <CardHeader className="text-center pb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{program.title}</h3>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground mb-6">{program.description}</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-primary" />
                      <span className="font-semibold">{program.price}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full"
                    onClick={() => handleBooking(program.title)}
                    data-testid={`button-book-${index}`}
                  >
                    Book Session
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
