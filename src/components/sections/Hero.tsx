import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CountdownTimer } from '@/components/ui/CountdownTimer';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage?.imageUrl || ''}
          alt={heroImage?.description || 'Hero Background'}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage?.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-in fade-in slide-in-from-left duration-1000">
          <Badge className="bg-accent text-black font-bold px-4 py-1 animate-pulse">
            ADMISSIONS OPEN 2024-25
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
            PREPARE FOR <span className="gold-gradient-text">PAKISTAN</span> ARMED FORCES
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg">
            Professional ISSB & Initial Test Preparation at The Forces Academy. 
            Join the elite league of successful officers.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-accent text-black hover:bg-accent/90 h-14 px-8 text-lg font-bold gap-2">
              APPLY NOW <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 hover:bg-white/10 gap-2">
              <MessageCircle className="w-5 h-5 text-accent" />
              WHATSAPP US
            </Button>
          </div>

          <div className="pt-8">
            <p className="text-sm font-medium tracking-widest text-white/60 uppercase">Next Batch Starts In</p>
            <CountdownTimer />
          </div>
        </div>
      </div>
    </section>
  );
};