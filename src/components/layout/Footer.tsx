import React from 'react';
import Link from 'next/link';
import { Shield, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6 col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-accent" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tighter leading-none text-white">THE FORCES</span>
                <span className="text-[10px] tracking-[0.3em] font-medium text-accent uppercase">Academy</span>
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Pakistan's most trusted military preparation academy. 
              We transform aspirants into dedicated officers of the state.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="p-2 bg-secondary rounded-lg hover:bg-accent hover:text-black transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><Link href="#" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="#courses" className="hover:text-accent transition-colors">Courses</Link></li>
              <li><Link href="#contact" className="hover:text-accent transition-colors">Admission</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Popular Courses</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><Link href="#" className="hover:text-accent transition-colors">ISSB Intensive</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">PMA Long Course</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">PAF Pilot Entry</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Navy Technical</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Get the latest ISSB tips and news.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-secondary/50 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 outline-none focus:border-accent"
              />
              <button className="bg-accent text-black px-4 py-2 rounded-lg font-bold text-sm">JOIN</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center md:text-left md:flex justify-between items-center text-xs text-muted-foreground uppercase tracking-widest">
          <p>© 2024 THE FORCES ACADEMY. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-accent">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};