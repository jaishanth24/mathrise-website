import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl text-gray-900 leading-tight">
                Excellence in Online Maths Education
              </h1>
              <p className="text-xl text-gray-600">
                Personalized one-on-one coaching that builds confidence and delivers real results
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Expert tutors with proven track records</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Tailored curriculum for each student's needs</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Flexible scheduling that fits your lifestyle</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">Interactive digital whiteboards and tools</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8" onClick={scrollToContact}>
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg px-8" onClick={scrollToContact}>
                Try Demo Class
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-4">
              <div className="flex -space-x-2 flex-shrink-0">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBoYXBweXxlbnwxfHx8fDE3Njc2ODg2ODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Student 1"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1758944132671-fce8138ed8a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwc3R1ZGVudHxlbnwxfHx8fDE3Njc2ODg2ODR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Student 2"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1568385247005-0d371d214a2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGxlYXJuZXIlMjBzbWlsaW5nfGVufDF8fHx8MTc2NzY4ODY4NHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Student 3"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1622319107576-cca7c8a906f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWVuYWdlJTIwc3R1ZGVudCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzY4ODY4NHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Student 4"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              </div>
              <p className="text-gray-600 text-sm sm:text-base">
                <span className="text-blue-600 font-medium">Trusted by over 1,000 students</span> across the Middle East
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white rounded-2xl p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-blue-50 rounded-xl">
                    <p className="text-4xl text-blue-600 mb-2">50+</p>
                    <p className="text-gray-700">Our Happy Students</p>
                  </div>
                  <div className="text-center p-6 bg-green-50 rounded-xl">
                    <p className="text-4xl text-green-600 mb-2">10+</p>
                    <p className="text-gray-700">Top class courses</p>
                  </div>
                  <div className="text-center p-6 bg-purple-50 rounded-xl">
                    <p className="text-4xl text-purple-600 mb-2">5</p>
                    <p className="text-gray-700">World Countries</p>
                  </div>
                  <div className="text-center p-6 bg-orange-50 rounded-xl">
                    <p className="text-4xl text-orange-600 mb-2">98%</p>
                    <p className="text-gray-700">Satisfaction Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}