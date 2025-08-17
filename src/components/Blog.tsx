import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Clock } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      title: "Building Scalable Microservices with .NET 8",
      description: "Learn how to architect and implement microservices using the latest .NET 8 features, including native AOT and performance improvements.",
      category: ".NET",
      readTime: "8 min read",
      publishDate: "2024-01-15",
      url: "https://tundehub.dev/building-scalable-microservices-dotnet8",
      featured: true
    },
    {
      title: "Azure DevOps CI/CD Best Practices",
      description: "A comprehensive guide to setting up robust CI/CD pipelines with Azure DevOps, including infrastructure as code and automated testing.",
      category: "DevOps",
      readTime: "12 min read",
      publishDate: "2024-01-08",
      url: "https://tundehub.dev/azure-devops-cicd-best-practices"
    },
    {
      title: "Entity Framework Core Performance Tips",
      description: "Optimize your EF Core applications with advanced querying techniques, caching strategies, and performance monitoring.",
      category: "Performance",
      readTime: "6 min read",
      publishDate: "2023-12-22",
      url: "https://tundehub.dev/ef-core-performance-tips"
    },
    {
      title: "Securing ASP.NET Core APIs with JWT",
      description: "Implement secure authentication and authorization in your APIs using JSON Web Tokens and best security practices.",
      category: "Security",
      readTime: "10 min read",
      publishDate: "2023-12-15",
      url: "https://tundehub.dev/securing-aspnet-core-jwt"
    },
    {
      title: "Monitoring Kubernetes Applications",
      description: "Set up comprehensive monitoring and observability for your Kubernetes workloads using Prometheus and Grafana.",
      category: "Kubernetes",
      readTime: "15 min read",
      publishDate: "2023-12-01",
      url: "https://tundehub.dev/monitoring-kubernetes-applications"
    },
    {
      title: "Clean Architecture in .NET Applications",
      description: "Implement clean architecture principles in your .NET applications for better maintainability and testability.",
      category: "Architecture",
      readTime: "11 min read",
      publishDate: "2023-11-18",
      url: "https://tundehub.dev/clean-architecture-dotnet"
    }
  ];

  const categories = [
    { name: "All", count: blogPosts.length },
    { name: ".NET", count: blogPosts.filter(p => p.category === ".NET").length },
    { name: "DevOps", count: blogPosts.filter(p => p.category === "DevOps").length },
    { name: "Performance", count: blogPosts.filter(p => p.category === "Performance").length },
    { name: "Security", count: blogPosts.filter(p => p.category === "Security").length }
  ];

  return (
    <section id="blog" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Latest <span className="bg-gradient-primary bg-clip-text text-transparent">Blog Posts</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Sharing insights, tutorials, and best practices from my journey in software development and cloud technologies.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant="outline"
              size="sm"
              className="hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              {category.name} ({category.count})
            </Button>
          ))}
        </div>

        <div className="grid gap-8">
          {/* Featured Post */}
          {blogPosts.filter(p => p.featured).map((post, index) => (
            <Card 
              key={post.title}
              className="overflow-hidden bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
            >
              <div className="grid lg:grid-cols-3 gap-0">
                <div className="lg:col-span-2">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Badge className="bg-primary/10 text-primary border-primary/20">Featured</Badge>
                      <Badge variant="secondary">{post.category}</Badge>
                    </div>
                    
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-2xl mb-3 hover:text-primary transition-colors cursor-pointer">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {post.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(post.publishDate).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <Button className="bg-gradient-primary hover:shadow-primary-glow transition-all duration-300">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Read Full Article
                    </Button>
                  </CardContent>
                </div>
                
                <div className="bg-gradient-primary/10 flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                      <ExternalLink className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">Read on TundeHub.dev</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {/* Other Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {blogPosts.filter(p => !p.featured).map((post, index) => (
              <Card 
                key={post.title}
                className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="mb-4">
                    <Badge variant="secondary" className="mb-3">{post.category}</Badge>
                    <CardTitle className="text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-sm line-clamp-3">
                      {post.description}
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.publishDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full hover:bg-primary/10 transition-colors">
                    <ExternalLink className="h-3 w-3 mr-2" />
                    Read Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-12 animate-fade-in-up">
          <Button 
            variant="outline" 
            size="lg" 
            className="hover:bg-primary/10 hover:border-primary transition-all duration-300"
            onClick={() => window.open('https://tundehub.dev', '_blank')}
          >
            Visit TundeHub.dev for More Articles
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
