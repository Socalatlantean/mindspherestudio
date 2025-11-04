import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Search } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Architecture of Awareness",
    category: "Psychology",
    excerpt: "How consciousness emerges through the interplay of regulation, attachment, and neural patterning.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
  },
  {
    id: 2,
    title: "Designing for Consciousness",
    category: "Design",
    excerpt: "The intersection of human-centered design and nervous system science.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
  },
  {
    id: 3,
    title: "The Future of Adaptive Systems",
    category: "Futurism",
    excerpt: "How AI and psychology converge to create truly intelligent interfaces.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
  },
  {
    id: 4,
    title: "Polyvagal Theory in Practice",
    category: "Psychology",
    excerpt: "Understanding the autonomic ladder and its role in human connection.",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80",
  },
  {
    id: 5,
    title: "Biophilic Design Principles",
    category: "Design",
    excerpt: "Creating spaces that mirror natural regulation patterns.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: 6,
    title: "The Enneagram as Operating System",
    category: "Insights",
    excerpt: "Personality typology meets behavioral architecture.",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80",
  },
];

const categories = ["All", "Psychology", "Design", "Futurism", "Culture", "Insights", "Robotics", "Augmented Reality", "Biotechnical", "Neurotechnology", "Wearables", "Hydro-Architectures", "Ethics", "Behavioral Science", "Human Systems", "Environmental Intelligence", "Aesthetics of Consciousness"];

export default function Blog() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-5xl md:text-6xl font-bold">
              <span className="text-gradient">Futureform</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              The Mindsphere Journal—where psychology, design, and futurism converge.
            </p>
            
            {/* Search */}
            <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Find topics on mind, systems, and future design..."
                className="pl-12 py-6 rounded-full"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Categories */}
      <section className="py-8 border-b border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Article */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <Card className="overflow-hidden glass-effect border-primary/20 hover:shadow-2xl transition-all duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <img 
                    src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
                    alt="Featured article"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center space-y-4">
                  <span className="text-sm font-medium text-accent">Psychology</span>
                  <h2 className="font-serif text-3xl font-bold">
                    The Architecture of Awareness
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    How consciousness emerges through the interplay of regulation, attachment, 
                    and neural patterning. An exploration of the systems that shape human experience.
                  </p>
                  <Button variant="outline" size="sm" className="rounded-full w-fit">
                    Read Article
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post, index) => (
              <Card 
                key={post.id} 
                className="overflow-hidden glass-effect border-primary/20 hover:shadow-xl transition-all duration-500 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-xs font-medium text-accent">{post.category}</span>
                  <h3 className="font-serif text-xl font-semibold line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary-glow p-0">
                    Read more →
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Subscribe */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Card className="p-12 glass-effect border-primary/20 text-center space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold">
                Join the Dialogue
              </h2>
              <p className="text-xl text-muted-foreground">
                Receive updates on the evolution of consciousness and design.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-6">
                <Input 
                  placeholder="Your email"
                  type="email"
                  className="rounded-full"
                />
                <Button className="rounded-full whitespace-nowrap">
                  Subscribe
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
