import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Glasses, 
  Shield, 
  Wifi, 
  Clock, 
  BarChart3, 
  Wrench,
  Video,
  Headphones,
  Database
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Glasses,
      title: "AR Smart Glass Integration",
      description: "Seamless integration with leading smart glass devices for hands-free operation in industrial environments.",
      badge: "Hardware"
    },
    {
      icon: Video,
      title: "Real-Time Expert Guidance",
      description: "Connect field technicians with remote experts through live video and AR annotations for instant problem-solving.",
      badge: "Collaboration"
    },
    {
      icon: Clock,
      title: "75% Faster Resolution",
      description: "Dramatically reduce maintenance time with step-by-step AR instructions and remote expert assistance.",
      badge: "Efficiency"
    },
    {
      icon: Wifi,
      title: "Offline Capability",
      description: "Access critical maintenance procedures and documentation even in areas with limited connectivity.",
      badge: "Reliability"
    },
    {
      icon: BarChart3,
      title: "Maintenance Analytics",
      description: "Track equipment performance, predict failures, and optimize maintenance schedules with AI-powered insights.",
      badge: "Intelligence"
    },
    {
      icon: Wrench,
      title: "Digital Work Instructions",
      description: "Interactive 3D overlays guide technicians through complex procedures with precision and clarity.",
      badge: "Guidance"
    },
    {
      icon: Database,
      title: "Equipment Knowledge Base",
      description: "Comprehensive database of equipment manuals, schematics, and troubleshooting guides at your fingertips.",
      badge: "Knowledge"
    },
    {
      icon: Headphones,
      title: "24/7 Expert Support",
      description: "Round-the-clock access to certified maintenance experts and technical specialists worldwide.",
      badge: "Support"
    },
    {
      icon: Shield,
      title: "Industrial-Grade Security",
      description: "Enterprise security with encrypted communications and compliance with industrial safety standards.",
      badge: "Security"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Smart Maintenance Solutions
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Next-Gen Maintenance
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive AR-powered maintenance platform designed to minimize downtime, 
            reduce costs, and maximize equipment reliability across your industrial operations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to revolutionize your maintenance operations?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Request Consultation
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Download ROI Calculator
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}