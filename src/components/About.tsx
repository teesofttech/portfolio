import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Lightbulb, Users, Rocket } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Building robust applications with .NET, ASP.NET Core, and modern frontend technologies."
    },
    {
      icon: Lightbulb,
      title: "Cloud Architecture",
      description: "Designing scalable solutions on Azure with microservices and serverless architectures."
    },
    {
      icon: Users,
      title: "Mentorship",
      description: "Passionate about sharing knowledge and helping developers grow in their careers."
    },
    {
      icon: Rocket,
      title: "Innovation",
      description: "Exploring cutting-edge technologies and contributing to open-source projects."
    }
  ];

  const journey = [
    { year: "2019", title: "Started Coding Journey", description: "Discovered programming and fell in love with problem-solving" },
    { year: "2020", title: "First .NET Project", description: "Built my first web application using ASP.NET Core" },
    { year: "2021", title: "Cloud Migration", description: "Led team in migrating legacy systems to Azure cloud" },
    { year: "2022", title: "Open Source Contributor", description: "Started contributing to various .NET open-source projects" },
    { year: "2023", title: "TundeHub Launch", description: "Launched my technical blog to share knowledge" },
    { year: "2024", title: "Content Creator", description: "Expanding into video content and podcast creation" }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate developer with over 5 years of experience building scalable applications and cloud solutions. 
            My journey spans from backend development to mentoring the next generation of developers.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {highlights.map((item, index) => (
            <Card 
              key={item.title} 
              className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Journey Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">
            My <span className="bg-gradient-primary bg-clip-text text-transparent">Journey</span>
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            {journey.map((milestone, index) => (
              <div 
                key={milestone.year}
                className="flex gap-6 items-start animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0">
                  <Badge variant="outline" className="bg-primary/10 border-primary/50 text-primary font-bold px-3 py-1">
                    {milestone.year}
                  </Badge>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-2">{milestone.title}</h4>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
                {index < journey.length - 1 && (
                  <div className="absolute left-[73px] mt-8 w-px h-8 bg-border"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mt-20 text-center animate-fade-in-up">
          <h3 className="text-2xl font-bold mb-8">Core Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'C#', '.NET 8', 'ASP.NET Core', 'Entity Framework', 'Azure', 'SQL Server',
              'Docker', 'Kubernetes', 'React', 'TypeScript', 'Node.js', 'Git',
              'Azure DevOps', 'Microservices', 'REST APIs', 'GraphQL'
            ].map((skill) => (
              <Badge 
                key={skill} 
                variant="secondary" 
                className="px-4 py-2 text-sm hover:bg-primary/10 hover:border-primary/50 transition-colors"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;