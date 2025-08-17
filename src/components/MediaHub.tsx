import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Mic, Youtube, Calendar, Users } from "lucide-react";

const MediaHub = () => {
  const videos = [
    {
      title: "Building Microservices with .NET 8",
      description: "A comprehensive tutorial on architecting microservices using the latest .NET 8 features and best practices.",
      duration: "24:35",
      views: "12.5K",
      publishDate: "2024-01-10",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop",
      url: "#"
    },
    {
      title: "Azure DevOps Pipeline Deep Dive",
      description: "Step-by-step guide to creating robust CI/CD pipelines with Azure DevOps and Infrastructure as Code.",
      duration: "32:18",
      views: "8.9K",
      publishDate: "2024-01-03",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop",
      url: "#"
    },
    {
      title: "Clean Architecture Explained",
      description: "Understanding clean architecture principles and implementing them in real-world .NET applications.",
      duration: "28:42",
      views: "15.2K",
      publishDate: "2023-12-20",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=225&fit=crop",
      url: "#"
    }
  ];

  const upcomingPodcasts = [
    {
      title: "The Developer's Journey",
      description: "Weekly conversations with developers about their career paths, challenges, and insights in the tech industry.",
      episodeCount: "Coming Soon",
      status: "In Development",
      category: "Career & Growth"
    },
    {
      title: "Tech Deep Dives",
      description: "Technical discussions about modern development practices, cloud technologies, and emerging trends.",
      episodeCount: "Coming Soon",
      status: "In Development", 
      category: "Technology"
    }
  ];

  return (
    <section id="media" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Media <span className="bg-gradient-primary bg-clip-text text-transparent">Hub</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Expanding knowledge sharing through video tutorials and upcoming podcast series covering development, career growth, and tech insights.
          </p>
        </div>

        {/* YouTube Videos Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8 animate-fade-in-up">
            <div className="p-2 bg-red-600 rounded-lg">
              <Youtube className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold">YouTube Videos</h3>
            <Badge variant="secondary" className="ml-auto">3 Videos</Badge>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <Card 
                key={video.title}
                className="overflow-hidden bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                      <Play className="h-6 w-6 text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-white text-xs">
                    {video.duration}
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <CardTitle className="text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {video.title}
                  </CardTitle>
                  <CardDescription className="text-sm line-clamp-2 mb-3">
                    {video.description}
                  </CardDescription>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {video.views} views
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(video.publishDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8 animate-fade-in-up">
            <Button variant="outline" className="hover:bg-red-600/10 hover:border-red-600 hover:text-red-600 transition-all duration-300">
              <Youtube className="h-4 w-4 mr-2" />
              Subscribe to Channel
            </Button>
          </div>
        </div>

        {/* Upcoming Podcasts Section */}
        <div>
          <div className="flex items-center gap-3 mb-8 animate-fade-in-up">
            <div className="p-2 bg-purple-600 rounded-lg">
              <Mic className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold">Upcoming Podcasts</h3>
            <Badge variant="secondary" className="ml-auto bg-purple-600/10 text-purple-600 border-purple-600/20">
              In Development
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {upcomingPodcasts.map((podcast, index) => (
              <Card 
                key={podcast.title}
                className="bg-gradient-card border-border hover:border-purple-600/50 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-purple-600/10 rounded-full flex-shrink-0">
                      <Mic className="h-6 w-6 text-purple-600" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg">{podcast.title}</CardTitle>
                        <Badge variant="outline" className="text-xs bg-purple-600/10 text-purple-600 border-purple-600/20">
                          {podcast.status}
                        </Badge>
                      </div>
                      
                      <CardDescription className="mb-4">
                        {podcast.description}
                      </CardDescription>
                      
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          {podcast.category}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {podcast.episodeCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8 animate-fade-in-up">
            <Card className="max-w-2xl mx-auto bg-gradient-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Mic className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-lg font-semibold mb-2">Stay Tuned for Podcast Launch!</h4>
                <p className="text-muted-foreground mb-4">
                  I'm working on launching exciting podcast series to share knowledge and connect with the developer community.
                </p>
                <Button className="bg-gradient-primary hover:shadow-primary-glow transition-all duration-300">
                  Get Notified When Live
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaHub;