import { Card } from "@/components/ui/card";
import { CheckCircle, Award } from "lucide-react";

interface Certification {
  name: string;
  organization: string;
}

interface PhilosophySectionProps {
  image?: string;
  philosophy: string;
  methodology: string[];
  certifications: Certification[];
}

export default function PhilosophySection({ image, philosophy, methodology, certifications }: PhilosophySectionProps) {
  return (
    <section id="philosophy" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-philosophy-title">Training Philosophy</h2>
          <p className="text-lg text-muted-foreground">The approach that drives results and transforms athletes</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {image && (
            <div className="rounded-2xl overflow-hidden h-full min-h-[500px]">
              <img 
                src={image} 
                alt="Training Philosophy" 
                className="w-full h-full object-cover"
                data-testid="img-philosophy"
              />
            </div>
          )}
          
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Core Philosophy</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">{philosophy}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Methodology</h3>
              <div className="space-y-3">
                {methodology.map((item, index) => (
                  <div key={index} className="flex items-start gap-3" data-testid={`methodology-${index}`}>
                    <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <p className="text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Certifications</h3>
              <div className="grid gap-4">
                {certifications.map((cert, index) => (
                  <Card key={index} className="p-4" data-testid={`cert-${index}`}>
                    <div className="flex items-center gap-3">
                      <Award className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-semibold">{cert.name}</p>
                        <p className="text-sm text-muted-foreground">{cert.organization}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
