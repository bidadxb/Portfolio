import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="h-screen py-20 bg-secondary/20 flex items-center snap-start snap-always">
      <div className="container mx-auto px-6 w-full">
        <div className="max-w-4xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Let's Connect
            </h2>
          </div>
          
          <Card className="animate-fade-in border-border/50 shadow-xl bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12">
              <div className="max-w-md mx-auto space-y-8">
                
                <h3 className="text-2xl font-semibold text-center">Get In Touch</h3>
                
                {/* Email */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent transition-all duration-300">
                    <Mail className="h-5 w-5 text-accent group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-sm text-muted-foreground">Email</p>
                    <a 
                      href="mailto:jk.gromadzki@gmail.com"
                      className="text-foreground hover:text-accent transition-colors duration-300 font-medium"
                    >
                      jk.gromadzki@gmail.com
                    </a>
                  </div>
                </div>
                
                {/* Location */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-accent/10 rounded-xl group-hover:bg-accent transition-all duration-300">
                    <MapPin className="h-5 w-5 text-accent group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground font-medium">
                      Dubai, UAE
                    </p>
                  </div>
                </div>
                
                {/* Primary CTA */}
                <Button 
                  size="lg" 
                  className="w-full bg-accent hover:bg-accent/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                  asChild
                >
                  <a href="mailto:jk.gromadzki@gmail.com">
                    <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    Send me an email
                  </a>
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