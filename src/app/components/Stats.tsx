import { Users, BookOpen, Award, Smile } from "lucide-react";

const stats = [
  {
    icon: Smile,
    number: "1,000+",
    label: "Happy Students"
  },
  {
    icon: Users,
    number: "2,000+",
    label: "Enrolled Learners"
  },
  {
    icon: BookOpen,
    number: "7+",
    label: "Expert Instructors"
  },
  {
    icon: Award,
    number: "98%",
    label: "Satisfaction Rate"
  }
];

export function Stats() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-blue-600 to-green-600 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl">Our Achievements</h2>
          <p className="text-xl text-blue-100">
            Numbers that speak to our commitment and success
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl">{stat.number}</div>
                <div className="text-lg text-blue-100">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
