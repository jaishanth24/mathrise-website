import { BookOpen, MessageCircle, Rocket } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "Choose a Course",
    description: "Browse our curriculum options and select the program that matches your needs"
  },
  {
    icon: MessageCircle,
    title: "Contact Us",
    description: "Reach out to our team and schedule a free demo class to experience MathRise"
  },
  {
    icon: Rocket,
    title: "Start Learning",
    description: "Begin your personalized learning journey with expert tutors by your side"
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl text-gray-900">How It Works</h2>
          <p className="text-xl text-gray-600">Getting started is simple and straightforward</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="text-center space-y-6">
                  <div className="relative inline-block">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto">
                      <Icon className="w-12 h-12 text-blue-600" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-2xl text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-1 bg-gradient-to-r from-blue-200 to-green-200 -translate-x-1/2 -z-10"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}