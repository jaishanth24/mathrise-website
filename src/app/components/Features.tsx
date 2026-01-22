import { Card, CardContent } from "./ui/card";
import { UserCheck, ClipboardCheck, Globe2, Heart } from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Personalized Coaching",
    description: "Every student gets a customized learning plan designed around their strengths, weaknesses, and goals"
  },
  {
    icon: ClipboardCheck,
    title: "Continuous Evaluation",
    description: "Regular assessments and progress tracking ensure consistent improvement and accountability"
  },
  {
    icon: Globe2,
    title: "Global Curriculum Expertise",
    description: "Our tutors are experts across CBSE, ICSE, IGCSE, British, MOE and more international curricula"
  },
  {
    icon: Heart,
    title: "Mentorship that Matters",
    description: "Beyond academics—we build confidence, resilience, and a growth mindset in every student"
  }
];

export function Features() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl text-gray-900">What Sets Us Apart</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive support that goes beyond traditional tutoring
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-2 border-gray-100 rounded-2xl shadow-sm hover:shadow-lg hover:border-blue-200 transition-all">
                <CardContent className="pt-8 pb-8 flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
