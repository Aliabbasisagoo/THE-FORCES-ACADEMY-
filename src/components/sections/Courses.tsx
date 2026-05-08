import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ShieldCheck, Target, UserCheck, Zap } from 'lucide-react';

const courses = [
  {
    title: "ISSB Preparation",
    desc: "Complete 5-day psychological and outdoor task training under expert supervision.",
    icon: ShieldCheck,
    img: 'issb-course',
    tag: 'Popular'
  },
  {
    title: "Initial Test Preparation",
    desc: "Intensive coaching for academic, intelligence, and preliminary tests.",
    icon: Target,
    img: 'pma-course',
    tag: 'Essential'
  },
  {
    title: "PMA Long Course",
    desc: "End-to-end guidance for aspirants aiming for the Pakistan Army.",
    icon: UserCheck,
    img: 'about-academy',
    tag: 'Military'
  },
  {
    title: "Navy & PAF Prep",
    desc: "Specialized coaching for PN and PAF initial and board tests.",
    icon: Zap,
    img: 'navy-course',
    tag: 'Technical'
  }
];

export const Courses = () => {
  return (
    <section id="courses" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-accent text-accent">PROGRAMS</Badge>
          <h2 className="text-4xl md:text-5xl font-black">Our Elite Training Courses</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the right path for your military career. We provide specialized 
            training for all wings of the Pakistan Armed Forces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, idx) => {
            const courseImg = PlaceHolderImages.find(img => img.id === course.img);
            return (
              <Card key={course.title} className="group border-white/5 bg-secondary/20 hover:bg-secondary/40 transition-all duration-500 hover:-translate-y-2">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                    <Image
                      src={courseImg?.imageUrl || ''}
                      alt={course.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                      data-ai-hint={courseImg?.imageHint}
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-accent text-black font-bold uppercase">{course.tag}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <course.icon className="w-10 h-10 text-accent" />
                  <CardTitle className="text-xl font-bold">{course.title}</CardTitle>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {course.desc}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button variant="link" className="text-accent p-0 font-bold group-hover:gap-4 transition-all">
                    LEARN MORE <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};