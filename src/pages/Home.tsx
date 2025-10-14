import { Link } from "react-router-dom";
import { Shield, Camera, Bell, MapPin, TreePine, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import elephantHero from "@/assets/elephant-hero.jpg";

const Home = () => {
  const features = [
    {
      icon: Camera,
      title: "Real-time Detection",
      description: "AI-powered camera system detects elephants instantly using advanced YOLOv8 technology."
    },
    {
      icon: Bell,
      title: "Instant Alerts",
      description: "Get immediate notifications when elephants are detected near human settlements."
    },
    {
      icon: Shield,
      title: "Community Safety",
      description: "Protect both human lives and wildlife through early warning systems."
    },
    {
      icon: MapPin,
      title: "Location Tracking",
      description: "Monitor elephant movement patterns across Chhattisgarh's forests."
    }
  ];

  const stats = [
    { icon: TreePine, value: "44%", label: "Forest Coverage" },
    { icon: Users, value: "3000+", label: "Wild Elephants" },
    { icon: Shield, value: "24/7", label: "Monitoring" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${elephantHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 animate-fade-in">
            Protecting Chhattisgarh's
            <span className="block text-primary mt-2">Wildlife & Communities</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 animate-fade-in">
            Advanced AI-powered elephant detection system safeguarding the harmony between 
            humans and wildlife in Chhattisgarh's rich forest landscapes.
          </p>
          <div className="flex gap-4 justify-center animate-fade-in">
            <Link to="/detection">
              <Button size="lg" className="text-lg px-8 py-6 bg-gradient-primary hover:opacity-90 shadow-glow">
                <Camera className="mr-2 h-5 w-5" />
                Start Detection
              </Button>
            </Link>
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="bg-gradient-card border-border shadow-elegant hover:shadow-glow transition-all">
                  <CardContent className="pt-8 text-center">
                    <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <div className="text-5xl font-bold text-foreground mb-2">{stat.value}</div>
                    <div className="text-muted-foreground text-lg">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Chhattisgarh Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold text-foreground mb-6">
              About Chhattisgarh's Wildlife
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Chhattisgarh, known as the "Rice Bowl of India," is home to dense forests covering 44% of its land area. 
              The state hosts over 3,000 wild elephants that migrate through forest corridors. Human-elephant conflict 
              has been a growing concern, with increasing encounters as settlements expand near elephant habitats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="bg-gradient-card border-border shadow-elegant">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">The Challenge</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>
                  As human populations grow and agricultural lands expand into forest areas, 
                  encounters between elephants and humans have increased. Elephants often raid 
                  crops during harvest season, leading to property damage and potential loss of life.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border shadow-elegant">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Our Solution</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                <p>
                  Elephant Watch uses cutting-edge AI and computer vision to detect elephants 
                  in real-time, providing early warnings to communities. This technology helps 
                  prevent conflicts while ensuring the safety of both humans and elephants.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-foreground mb-16">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="bg-gradient-card border-border shadow-elegant hover:shadow-glow transition-all hover:scale-105">
                  <CardHeader>
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <Card className="bg-gradient-primary border-0 shadow-elegant text-center">
            <CardContent className="py-16 px-8">
              <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                Ready to Start Monitoring?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Join us in protecting Chhattisgarh's wildlife and communities with advanced AI detection technology.
              </p>
              <Link to="/detection">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-lg">
                  <Camera className="mr-2 h-5 w-5" />
                  Launch Detection System
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
