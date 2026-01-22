import { Card, CardContent } from "./ui/card";
import { Check, Star, Users, TrendingUp } from "lucide-react";

const proofPoints = [
  {
    icon: Check,
    title: "Proven Results",
    description: "98% of our students improve their grades within 3 months"
  },
  {
    icon: Star,
    title: "Top-Rated Tutors",
    description: "Handpicked educators with years of teaching experience"
  },
  {
    icon: Users,
    title: "Parent Approved",
    description: "Thousands of satisfied parents across Saudi Arabia & UAE"
  },
  {
    icon: TrendingUp,
    title: "Confidence Builder",
    description: "Watch your child grow in mathematical skills and self-belief"
  }
];

export function SocialProof() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl text-gray-900">See the Difference</h2>
          <p className="text-xl text-gray-600">MathRise Trusted by Parents & Students</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {proofPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <Card key={index} className="bg-white border-none rounded-2xl shadow-md hover:shadow-xl transition-shadow">
                <CardContent className="pt-8 pb-8 space-y-4">
                  <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl text-gray-900">{point.title}</h3>
                  <p className="text-gray-600">{point.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
