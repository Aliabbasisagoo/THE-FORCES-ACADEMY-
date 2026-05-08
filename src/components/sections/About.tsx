import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle2 } from 'lucide-react';

export const About = () => {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-academy');
  
  const points = [
    "Experienced Retired Officers",
    "ISSB Preparation Experts",
    "Personality Grooming Sessions",
    "Comprehensive Interview Prep",
    "Physical & Mental Training",
    "Personalized Mentorship"
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="military-grid absolute inset-0 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative group animate-in fade-in duration-1000">
          <div className="absolute -inset-4 border-2 border-accent/20 rounded-xl group-hover:border-accent/40 transition-colors" />
          <div className="relative aspect-square overflow-hidden rounded-xl shadow-2xl">
            <Image
              src={aboutImage?.imageUrl || ''}
              alt={aboutImage?.description || 'About The Forces Academy'}
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              data-ai-hint={aboutImage?.imageHint}
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-accent p-8 rounded-lg shadow-xl hidden lg:block">
            <p className="text-black font-black text-4xl">15+</p>
            <p className="text-black/80 font-bold text-sm uppercase tracking-wider">Years Excellence</p>
          </div>
        </div>

        <div className="space-y-8 animate-in fade-in slide-in-from-right duration-1000">
          <div className="space-y-4">
            <h2 className="text-sm font-bold tracking-[0.3em] text-accent uppercase">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-black leading-tight">
              Shaping The Future Leaders of Pakistan
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Forces Academy stands as Pakistan's premier institute for military preparation. 
              Under the guidance of retired high-ranking officers, we provide a disciplined 
              and motivational environment where aspirants transform into officers.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {points.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};