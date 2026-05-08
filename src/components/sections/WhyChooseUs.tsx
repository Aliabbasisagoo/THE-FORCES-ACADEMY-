import React from 'react';
import { Award, GraduationCap, Users, TrendingUp } from 'lucide-react';

const stats = [
  { label: "Students Trained", value: "5000+", icon: Users },
  { label: "Success Rate", value: "90%", icon: TrendingUp },
  { label: "Expert Trainers", value: "25+", icon: Award },
  { label: "Years Experience", value: "15+", icon: GraduationCap },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 bg-black/20" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, idx) => (
            <div key={stat.label} className="space-y-4 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
              <div className="mx-auto w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center">
                <stat.icon className="w-10 h-10 text-accent" />
              </div>
              <div className="space-y-1">
                <h3 className="text-5xl font-black text-white">{stat.value}</h3>
                <p className="text-accent/80 font-bold uppercase tracking-widest text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};