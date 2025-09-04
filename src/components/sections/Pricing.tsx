import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const plans = [
    {
      name: "Essential",
      description: "Perfect for small facilities and maintenance teams",
      price: "$299",
      period: "/month",
      badge: null,
      features: [
        "Up to 5 smart glass devices",
        "Basic remote assistance",
        "Standard maintenance protocols",
        "Email support",
        "Basic reporting dashboard",
        "Mobile app access"
      ],
      cta: "Start Free Trial",
      popular: false
    },
    {
      name: "Professional",
      description: "Best for growing industrial operations",
      price: "$899",
      period: "/month",
      badge: "Most Popular",
      features: [
        "Up to 25 smart glass devices",
        "Advanced remote diagnostics",
        "Custom maintenance workflows",
        "Priority technical support",
        "Advanced analytics & insights",
        "Multi-facility management",
        "Integration with existing systems",
        "Training & onboarding included"
      ],
      cta: "Schedule Consultation",
      popular: true
    },
    {
      name: "Enterprise",
      description: "For large-scale industrial operations",
      price: "Custom",
      period: "",
      badge: "Contact Sales",
      features: [
        "Unlimited smart glass devices",
        "AI-powered predictive maintenance",
        "24/7 dedicated support hotline",
        "Custom API integrations",
        "Advanced security & compliance",
        "SLA guarantee (99.9% uptime)",
        "Dedicated account manager",
        "On-site training & implementation"
      ],
      cta: "Request Quote",
      popular: false
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/20">
            SmartGlass Connect Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Flexible Solutions for
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Every Operation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Choose the right SmartGlass Connect plan for your industrial maintenance needs. 
            Transparent pricing with no hidden fees. Scale as your operation grows.
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm">
              Monthly
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Annual
              <Badge variant="secondary" className="ml-2 text-xs bg-secondary/20 text-secondary">
                Save 15%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={cn(
                "relative overflow-hidden transition-all duration-300 hover:shadow-lg",
                plan.popular 
                  ? "border-primary/50 shadow-lg shadow-primary/10 scale-105" 
                  : "border-border/50 hover:border-primary/20"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit border-secondary/30 text-secondary">
                    {plan.badge}
                  </Badge>
                )}
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">
                  {plan.description}
                </CardDescription>
                
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={cn(
                    "w-full text-base py-6",
                    plan.popular 
                      ? "bg-primary hover:bg-primary/90" 
                      : ""
                  )}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === "Professional" && (
                  <p className="text-center text-sm text-muted-foreground">
                    30-day free trial • Implementation support included
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            Need a custom industrial solution?
          </h3>
          <p className="text-muted-foreground mb-6">
            We work with large industrial facilities to create tailored SmartGlass Connect 
            solutions that integrate seamlessly with your existing maintenance operations.
          </p>
          <Button variant="outline" size="lg" className="border-primary/30 hover:bg-primary/5">
            Discuss Custom Requirements
          </Button>
        </div>
      </div>
    </section>
  )
}