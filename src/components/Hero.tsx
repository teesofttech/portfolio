import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Twitter, Mail } from "lucide-react";
import heroProfile from "@/assets/hero-profile.jpeg";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up md:ml-20 mt-24 md:mt-0">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-glow">
                👋 Available for opportunities
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent leading-tight">
                Tunde
                <br />
                <span className="text-foreground">Developer</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                .NET & Cloud enthusiast sharing knowledge through code, blogs, videos, and podcasts. 
                Building the future, one line at a time.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-3">
                {['.NET', 'ASP.NET Core', 'Azure', 'C#', 'React', 'TypeScript'].map((tech) => (
                  <span 
                    key={tech}
                    className="px-3 py-1 bg-card border border-border rounded-full text-sm font-medium hover:border-primary/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-primary hover:shadow-primary-glow transition-all duration-300">
                View My Work
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="hover:bg-primary/10 hover:border-primary transition-all duration-300">
                Download Resume
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Mail, href: "#", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-3 rounded-full bg-card border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5 group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end animate-fade-in-up md:pr-24" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-2xl opacity-50 scale-105"></div>
              <img
                src={heroProfile}
                alt="Tunde - Developer"
                className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-3xl border-2 border-primary/20 shadow-card"
              />
              <div className="absolute -bottom-4 -right-4 bg-gradient-primary p-4 rounded-2xl shadow-primary-glow">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary-foreground">10+</div>
                  <div className="text-xs text-primary-foreground/80">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;