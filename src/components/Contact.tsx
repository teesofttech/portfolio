import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter, MessageSquare } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Drop me a line anytime",
      value: "hello@tundehub.dev",
      href: "mailto:hello@tundehub.dev",
      primary: true
    },
    {
      icon: MessageSquare,
      title: "Let's Chat",
      description: "Schedule a conversation",
      value: "Book a Call",
      href: "#",
      primary: false
    },
    {
      icon: MapPin,
      title: "Location",
      description: "Available for remote work",
      value: "Global",
      href: "#",
      primary: false
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      href: "#",
      description: "Open source projects and code samples"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: "#",
      description: "Professional network and career updates"
    },
    {
      icon: Twitter,
      name: "Twitter",
      href: "#",
      description: "Tech thoughts and industry insights"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Let's <span className="bg-gradient-primary bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Whether you're looking for collaboration, mentorship, or just want to discuss technology, 
            I'd love to hear from you. Let's build something amazing together.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Methods */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <Card 
                key={method.title}
                className={`bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up cursor-pointer ${
                  method.primary ? 'ring-2 ring-primary/20 border-primary/30' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => method.href !== '#' && window.open(method.href, '_blank')}
              >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300 ${
                    method.primary ? 'bg-gradient-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                  }`}>
                    <method.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{method.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{method.description}</p>
                  <p className={`font-medium ${method.primary ? 'text-primary' : 'text-foreground'}`}>
                    {method.value}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <Card className="bg-gradient-primary/5 border-primary/20 mb-16 animate-fade-in-up">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Start a Project?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm always interested in discussing new opportunities, whether it's a full-time role, 
                consulting project, or collaborative venture. Let's explore how we can work together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:shadow-primary-glow transition-all duration-300"
                  onClick={() => window.open('mailto:hello@tundehub.dev', '_blank')}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="hover:bg-primary/10 hover:border-primary transition-all duration-300"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Schedule Call
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <div className="animate-fade-in-up">
            <h3 className="text-xl font-bold text-center mb-8">Connect on Social</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <social.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium group-hover:text-primary transition-colors">
                      {social.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {social.description}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <Card className="mt-16 bg-gradient-card border-border animate-fade-in-up">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
              <p className="text-muted-foreground mb-6">
                Get notified about new blog posts, videos, and podcast episodes. No spam, just quality content.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                />
                <Button className="bg-gradient-primary hover:shadow-primary-glow transition-all duration-300">
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;