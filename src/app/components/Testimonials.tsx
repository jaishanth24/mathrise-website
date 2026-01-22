import { Card, CardContent } from "./ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Deepthy",
    role: "Parent",
    text: "Last year my twin daughters (Anvitha and Anshika) attended extra coaching for 5th Grade Singapore Math, and this year they are learning 6th Grade Cambridge Math from Ms. Nandhini. Her patience and flexibility make her an outstanding tutor. She explains concepts gently and clearly, ensuring both my daughters fully understand before they begin practicing. She's always willing to offer extra classes when needed and prepares them thoroughly for tests. Thanks to her support, both girls have achieved excellent marks in their school exams. She is truly an excellent choice for children who need extra support with math.",
    rating: 5,
    isLong: true
  },
  {
    name: "Dr. Mohamed Sherif Sirajudeen PhD",
    role: "Parent",
    text: "I want to sincerely thank Nandhini Madam for her dedication and support as Fathima's (Grade 7) math teacher. She has made a positive impact by teaching with patience, enthusiasm, and clarity. Fathima feels motivated and confident in her math skills thanks to her encouraging approach. We genuinely appreciate Madam's hard work in helping our daughter succeed and develop a love for learning. Her commitment is truly inspiring. Thank you, Madam Nandhini!",
    rating: 5,
    isLong: true
  },
  {
    name: "Karthick",
    role: "Parent",
    text: "My child is in Grade 1 (IGCSE) and she easily understands her lessons with Saranya Ma'am. The way she explains makes learning simple and clear.",
    rating: 5,
    isLong: false
  },
  {
    name: "Anuja",
    role: "Parent",
    text: "My child is in Grade 9 (CBSE) and has really benefited from Ms. Saranya. The lessons are clear, patient, and tailored to my child's needs. Her confidence in math has grown so much, and test anxiety has decreased. I'm very happy with the progress.",
    rating: 5,
    isLong: false
  },
  {
    name: "Harshitha",
    role: "Student, Grade 8",
    text: "The teaching is very clear and supportive. I am able to understand all my sums thoroughly now.",
    rating: 5,
    isLong: false
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl text-gray-900">Student & Parent Reviews</h2>
          <p className="text-xl text-gray-600">Real experiences from our MathRise community</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* First two testimonials - full width cards */}
          {testimonials.slice(0, 2).map((testimonial, index) => (
            <Card key={index} className="border-2 border-blue-100 rounded-3xl shadow-lg bg-blue-50/20">
              <CardContent className="pt-8 pb-6 px-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FFB703] text-[#FFB703]" />
                  ))}
                </div>
                <div className="relative">
                  <Quote className="w-8 h-8 text-gray-400 absolute -top-2 -left-2 transform scale-x-[-1]" />
                  <div className={`pl-6 ${testimonial.isLong ? 'max-h-40 overflow-y-auto pr-2' : ''}`} style={testimonial.isLong ? { scrollbarWidth: 'thin', scrollbarColor: '#9ca3af #e5e7eb' } : {}}>
                    <p className="text-gray-800 leading-relaxed font-serif">
                      {testimonial.text}
                    </p>
                  </div>
                </div>
                <div className="border-t-2 border-blue-100 pt-4">
                  <div className="text-gray-900 font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-blue-700">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {/* Remaining testimonials in a 3-column grid */}
          <div className="md:col-span-2 grid md:grid-cols-3 gap-6">
            {testimonials.slice(2).map((testimonial, index) => (
              <Card key={index + 2} className="border-2 border-blue-100 rounded-3xl shadow-lg bg-blue-50/20 h-full">
                <CardContent className="pt-6 pb-6 px-5 space-y-4 h-full flex flex-col">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FFB703] text-[#FFB703]" />
                    ))}
                  </div>
                  <div className="relative flex-grow">
                    <Quote className="w-6 h-6 text-gray-400 absolute -top-2 -left-2 transform scale-x-[-1]" />
                    <p className="text-gray-800 leading-relaxed pl-6 text-sm font-serif">{testimonial.text}</p>
                  </div>
                  <div className="border-t-2 border-blue-100 pt-4">
                    <div className="text-gray-900 font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-blue-700">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}