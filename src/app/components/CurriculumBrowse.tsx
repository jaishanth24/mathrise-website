import { Card, CardContent } from "./ui/card";
import { BookOpen, GraduationCap, Globe2, School, BookText, FileText } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

const curricula = [
  {
    icon: BookOpen,
    name: "CBSE",
    description: "Central Board of Secondary Education",
    color: "from-blue-500 to-blue-600",
    page: 'cbse' as const
  },
  {
    icon: GraduationCap,
    name: "ICSE",
    description: "Indian Certificate of Secondary Education",
    color: "from-green-500 to-green-600",
    page: 'icse' as const
  },
  {
    icon: Globe2,
    name: "IGCSE",
    description: "International General Certificate",
    color: "from-purple-500 to-purple-600",
    page: 'igcse' as const
  },
  {
    icon: School,
    name: "British Curriculum",
    description: "UK National Curriculum",
    color: "from-pink-500 to-pink-600",
    page: 'british' as const
  },
  {
    icon: BookText,
    name: "MOE (UAE)",
    description: "Ministry of Education - UAE",
    color: "from-orange-500 to-orange-600",
    page: 'moe-uae' as const
  },
  {
    icon: FileText,
    name: "Other Syllabus",
    description: "Custom curriculum support",
    color: "from-indigo-500 to-indigo-600",
    page: 'other' as const
  }
];

export function CurriculumBrowse() {
  const { navigateTo } = useNavigation();

  return (
    <section id="curriculum" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl text-gray-900">Browse by Curriculum</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert tutoring for all major international and regional curricula
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curricula.map((curriculum, index) => {
            const Icon = curriculum.icon;
            return (
              <Card 
                key={index} 
                className="group border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-500 transition-all cursor-pointer"
                onClick={() => navigateTo(curriculum.page)}
              >
                <CardContent className="pt-8 pb-8 space-y-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${curriculum.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl text-gray-900 mb-2">{curriculum.name}</h3>
                    <p className="text-gray-600">{curriculum.description}</p>
                  </div>
                  <div className="pt-2">
                    <span className="text-blue-600 group-hover:underline">Learn more →</span>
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