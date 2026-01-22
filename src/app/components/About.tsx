import { Card, CardContent } from "./ui/card";
import { Clock, Globe, Monitor, Trophy } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl text-gray-900">Why Choose MathRise?</h2>
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                MathRise brings world-class mathematics education to students across Saudi Arabia 
                and the Middle East. We understand the unique needs of students in our region and 
                tailor our approach accordingly.
              </p>
              <p>
                Our platform combines flexibility with excellence—learn from anywhere, at any time, 
                with interactive digital whiteboards, engaging quizzes, and real-time feedback that 
                keeps students motivated and parents informed.
              </p>
              <p>
                We're not just about improving grades; we're about building confidence, critical 
                thinking, and a genuine love for mathematics that lasts a lifetime.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Card className="border-none rounded-2xl shadow-lg bg-white">
              <CardContent className="pt-6 pb-6 text-center space-y-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg text-gray-900">Flexible Timing</h3>
                <p className="text-sm text-gray-600">Learn at your own pace and schedule</p>
              </CardContent>
            </Card>
            
            <Card className="border-none rounded-2xl shadow-lg bg-white">
              <CardContent className="pt-6 pb-6 text-center space-y-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto">
                  <Monitor className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg text-gray-900">Digital Tools</h3>
                <p className="text-sm text-gray-600">Interactive whiteboards & resources</p>
              </CardContent>
            </Card>
            
            <Card className="border-none rounded-2xl shadow-lg bg-white">
              <CardContent className="pt-6 pb-6 text-center space-y-3">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto">
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg text-gray-900">Fun Quizzes</h3>
                <p className="text-sm text-gray-600">Gamified learning experience</p>
              </CardContent>
            </Card>
            
            <Card className="border-none rounded-2xl shadow-lg bg-white">
              <CardContent className="pt-6 pb-6 text-center space-y-3">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-lg text-gray-900">Local Focus</h3>
                <p className="text-sm text-gray-600">Tailored for Saudi & Middle East</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}