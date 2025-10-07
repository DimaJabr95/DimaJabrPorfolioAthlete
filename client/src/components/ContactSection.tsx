import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Instagram, Twitter, Youtube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContactInfo {
  location: string;
  phone: string;
  email: string;
  socials: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
}

interface ContactSectionProps {
  contactInfo: ContactInfo;
}

export default function ContactSection({ contactInfo }: ContactSectionProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: "Message Sent!",
      description: "I'll get back to you within 24 hours.",
    });
    setFormData({ name: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-contact-title">Get In Touch</h2>
          <p className="text-lg text-muted-foreground">Ready to elevate your game? Let's start your journey to peak performance</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-name"
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label htmlFor="service">Service Interest</Label>
                <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                  <SelectTrigger data-testid="select-service">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="performance">Athletic Performance</SelectItem>
                    <SelectItem value="strength">Strength & Conditioning</SelectItem>
                    <SelectItem value="skills">Skills Development</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  required
                  data-testid="input-message"
                />
              </div>

              <Button type="submit" className="w-full" size="lg" data-testid="button-submit">
                Send Message
              </Button>
            </form>
          </Card>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3" data-testid="info-location">
                  <MapPin className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-semibold">Training Location</p>
                    <p className="text-muted-foreground">{contactInfo.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3" data-testid="info-phone">
                  <Phone className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-muted-foreground">{contactInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3" data-testid="info-email">
                  <Mail className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">{contactInfo.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Follow Me</h3>
              <div className="flex gap-4">
                {contactInfo.socials.instagram && (
                  <Button size="icon" variant="outline" data-testid="link-instagram">
                    <Instagram className="w-5 h-5" />
                  </Button>
                )}
                {contactInfo.socials.twitter && (
                  <Button size="icon" variant="outline" data-testid="link-twitter">
                    <Twitter className="w-5 h-5" />
                  </Button>
                )}
                {contactInfo.socials.youtube && (
                  <Button size="icon" variant="outline" data-testid="link-youtube">
                    <Youtube className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </div>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <p className="font-semibold mb-2">Response Time</p>
              <p className="text-muted-foreground">I typically respond to all inquiries within 24 hours during business days.</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
