import { Rocket, Mail, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="w-6 h-6 text-primary" />
              <span className="text-xl font-display font-bold text-white">
                AIR<span className="text-primary">NOVA</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-md font-sans">
              Pushing the boundaries of autonomous flight and aviation technology. 
              We are a student-run team dedicated to innovation, competition, and education in aerospace engineering.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-display font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</a></li>
              <li><a href="#team" className="text-muted-foreground hover:text-primary transition-colors">Team</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-display font-bold mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <a href="mailto:contact@airnova.edu" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              contact@airnova.edu
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Team Airnova. All rights reserved.</p>
          <p className="opacity-10 hover:opacity-100 transition-opacity cursor-default select-none">designed and made by Jay</p>
          <p>Designed for the Future.</p>
        </div>
      </div>
    </footer>
  );
}
