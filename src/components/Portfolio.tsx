import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Microservices",
      description: "A scalable e-commerce platform built with .NET microservices architecture, featuring order management, payment processing, and inventory tracking.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: [".NET 8", "Azure", "Docker", "RabbitMQ", "SQL Server"],
      githubUrl: "#",
      liveUrl: "#",
      featured: true
    },
    {
      title: "DevOps Dashboard",
      description: "Real-time monitoring dashboard for CI/CD pipelines with Azure DevOps integration and custom analytics.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      technologies: ["ASP.NET Core", "SignalR", "Azure DevOps", "React", "Chart.js"],
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      title: "Learning Management System",
      description: "Full-featured LMS with course management, video streaming, and progress tracking for educational institutions.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
      technologies: ["Blazor", "Entity Framework", "Azure Media Services", "Identity"],
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      title: "Healthcare API Gateway",
      description: "Secure API gateway for healthcare applications with FHIR compliance and advanced authentication.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      technologies: ["ASP.NET Core", "OAuth 2.0", "FHIR", "Azure API Management"],
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      title: "Real-time Chat Application",
      description: "WebSocket-based chat application with file sharing, message encryption, and group management features.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      technologies: ["SignalR", "Redis", "JWT", "React", "TypeScript"],
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      title: "Cloud-Native Monitoring",
      description: "Kubernetes-native monitoring solution with custom metrics collection and alerting capabilities.",
      image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=600&h=400&fit=crop",
      technologies: ["Kubernetes", "Prometheus", "Grafana", "Go", "Helm"],
      githubUrl: "#",
      liveUrl: "#"
    }
  ];

  return (
    <section id="portfolio" className="py-5 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of my recent work spanning web applications, cloud solutions, and open-source contributions.
          </p>
        </div>

        <div className="grid gap-8">
          {/* Featured Project */}
          {projects.filter(p => p.featured).map((project, index) => (
            <Card 
              key={project.title}
              className="overflow-hidden bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 lg:h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary/90 hover:bg-primary">Featured</Badge>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <div className="space-y-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex gap-3">
                      <Button size="sm" className="bg-gradient-primary hover:shadow-primary-glow transition-all duration-300">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                      <Button variant="outline" size="sm" className="hover:bg-primary/10 transition-colors">
                        <Github className="h-4 w-4 mr-2" />
                        View Code
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}

          {/* Other Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {projects.filter(p => !p.featured).map((project, index) => (
              <Card 
                key={project.title}
                className="overflow-hidden bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-lg mb-2">{project.title}</CardTitle>
                    <CardDescription className="text-sm line-clamp-3">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 text-xs hover:bg-primary/10">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Demo
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 text-xs hover:bg-primary/10">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-12 animate-fade-in-up">
          <Button variant="outline" size="lg" className="hover:bg-primary/10 hover:border-primary transition-all duration-300">
            View All Projects on GitHub
            <Github className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
