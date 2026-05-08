import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-[0.3em] text-accent uppercase">Contact Us</h2>
              <h3 className="text-4xl font-black leading-tight">Get In Touch With Our Mentors</h3>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Have questions about the admission process or training schedule? 
                Our team is ready to assist you in your journey to the forces.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Phone, label: "Phone", val: "+92 300 1234567", href: "tel:+923001234567" },
                { icon: MessageCircle, label: "WhatsApp", val: "+92 300 1234567", href: "https://wa.me/923001234567" },
                { icon: Mail, label: "Email", val: "info@forcesacademy.pk", href: "mailto:info@forcesacademy.pk" },
                { icon: MapPin, label: "Location", val: "Office 12, Cavalry Ground, Lahore, Pakistan", href: "#" },
              ].map((item) => (
                <a 
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 p-4 rounded-xl bg-secondary/40 hover:bg-secondary transition-colors group"
                >
                  <div className="bg-accent/20 p-3 rounded-lg group-hover:bg-accent group-hover:text-black transition-colors">
                    <item.icon className="w-5 h-5 text-accent group-hover:text-black" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-white/40">{item.label}</p>
                    <p className="font-bold">{item.val}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-secondary/40 p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Ahmad Ali" className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="03xx xxxxxxx" className="bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="ahmad@example.com" className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea id="message" placeholder="I want to inquire about ISSB course..." className="min-h-[150px] bg-background/50" />
              </div>
              <Button className="w-full h-14 bg-accent text-black font-bold text-lg hover:bg-accent/90 gap-2">
                SEND INQUIRY <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};