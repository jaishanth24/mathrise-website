import { Card, CardContent } from "./ui/card";

const grades = [
  { number: 1, label: "Grade 1" },
  { number: 2, label: "Grade 2" },
  { number: 3, label: "Grade 3" },
  { number: 4, label: "Grade 4" },
  { number: 5, label: "Grade 5" },
  { number: 6, label: "Grade 6" },
  { number: 7, label: "Grade 7" },
  { number: 8, label: "Grade 8" },
  { number: 9, label: "Grade 9" },
];

interface GradeSelectorProps {
  onGradeClick?: () => void;
}

export function GradeSelector({ onGradeClick }: GradeSelectorProps) {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl text-gray-900">Choose Your Grade</h2>
          <p className="text-xl text-gray-600">
            Select your grade level to get started with personalized learning
          </p>
        </div>
        
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
          {grades.map((grade) => (
            <Card
              key={grade.number}
              className="group border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-blue-500 transition-all cursor-pointer"
              onClick={onGradeClick}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform mb-3">
                  <span className="text-2xl text-white">{grade.number}</span>
                </div>
                <p className="text-gray-700">{grade.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}