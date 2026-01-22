import { Card, CardContent } from "./ui/card";
import { User, Zap, Target, Award } from "lucide-react";

const benefits = [
  {
    icon: User,
    title: "Personalized Coaching",
    description: "One-on-one attention tailored to your child's learning style and pace"
  },
  {
    icon: Target,
    title: "Focused Attention",
    description: "Dedicated sessions that address specific strengths and areas for improvement"
  },
  {
    icon: Zap,
    title: "Faster Results",
    description: "Accelerated learning with proven methods that deliver measurable outcomes"
  },
  {
    icon: Award,
    title: "Expert Mentorship",
    description: "Experienced educators committed to your child's academic excellence"
  }
];

export function ValueProposition() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl text-gray-900">Why Parents Choose MathRise</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your child's relationship with mathematics through personalized guidance
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
