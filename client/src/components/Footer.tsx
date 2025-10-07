import { Instagram, Twitter, Youtube, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    toast({
      title: "Subscribed!",
      description: "You'll receive training tips and updates.",
    });
    setEmail('');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Jordan Smith</h3>
            <p className="text-muted-foreground mb-6">
              Professional basketball player and certified personal trainer dedicated to helping athletes reach their peak performance.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" data-testid="footer-instagram">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="outline" data-testid="footer-twitter">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="outline" data-testid="footer-youtube">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('career')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-career"
                >
                  Career Highlights
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('training')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-training"
                >
                  Training Programs
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-testimonials"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">Get training tips and updates delivered to your inbox.</p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter"
              />
              <Button type="submit" data-testid="button-newsletter">
                <Mail className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Jordan Smith. All rights reserved. | CSCS, CPT Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
