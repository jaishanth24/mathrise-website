import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { BookOpen, Users, Award, Target, CheckCircle2, GraduationCap, FileText, BarChart, Phone, MessageCircle, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import { GradeSelector } from "../components/GradeSelector";
import { ContactButtons } from "../components/ContactButtons";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export function MOEUAEPage() {
  const scrollToContact = () => {
    const element = document.getElementById('moe-contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl text-gray-900 leading-tight">
              Online UAE Maths Tutor in Saudi Arabia – Learn with MathRise
            </h1>
            <p className="text-xl text-gray-600">
              Expert UAE Ministry of Education curriculum maths tutoring. Personalized online classes for UAE curriculum students in Saudi Arabia and the Middle East.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8" onClick={scrollToContact}>
                Book Free Demo
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg px-8" onClick={scrollToContact}>
                Enroll Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* UAE MOE Curriculum Overview */}
      <section id="moe-curriculum" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl text-gray-900">UAE Ministry of Education Curriculum Overview</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the UAE MOE education framework
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all">
              <CardContent className="pt-8 pb-8 space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900 mb-3">Curriculum Structure</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Kindergarten (KG 1-2)</li>
                    <li>• Cycle 1 (Grades 1-4)</li>
                    <li>• Cycle 2 (Grades 5-9)</li>
                    <li>• Bilingual education focus</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all">
              <CardContent className="pt-8 pb-8 space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                  <BarChart className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900 mb-3">Key Subjects & Values</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Mathematics excellence</li>
                    <li>• Arabic language integration</li>
                    <li>• Islamic and moral education</li>
                    <li>• Cultural heritage focus</li>
                    <li>• Innovation emphasis</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all">
              <CardContent className="pt-8 pb-8 space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900 mb-3">Assessment & Progression</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Continuous assessment</li>
                    <li>• Standardized testing</li>
                    <li>• EmSAT examinations</li>
                    <li>• Skills-based evaluation</li>
                    <li>• Regular monitoring</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Grade Selector */}
      <GradeSelector onGradeClick={scrollToContact} />

      {/* How We Teach */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl text-gray-900">How We Teach in Online UAE Maths Tutor at MathRise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Teaching methodology aligned with UAE MOE standards
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">MOE Standards</h3>
              <p className="text-gray-600">
                Teaching fully aligned with UAE Ministry of Education curriculum
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">One-on-One Learning</h3>
              <p className="text-gray-600">
                Personalized sessions focused on individual student progress
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Conceptual Clarity</h3>
              <p className="text-gray-600">
                Deep understanding through practical examples and applications
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Progress Tracking</h3>
              <p className="text-gray-600">
                Regular assessments and reports aligned with MOE evaluation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose MathRise */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl text-gray-900">Why Choose MathRise</h2>
            <p className="text-xl text-gray-600">
              Trusted partner for UAE curriculum mathematics education
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">UAE Curriculum Experts</h3>
                <p className="text-gray-600">Tutors experienced in MOE curriculum and standards</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Bilingual Support</h3>
                <p className="text-gray-600">Teaching in English and Arabic as needed</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">EmSAT Preparation</h3>
                <p className="text-gray-600">Focused preparation for EmSAT mathematics exams</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Interactive Classes</h3>
                <p className="text-gray-600">Engaging sessions with digital tools and resources</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Flexible Timing</h3>
                <p className="text-gray-600">Schedule that works for your family</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Regular Updates</h3>
                <p className="text-gray-600">Parents kept informed of student progress</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get in Touch with MathRise */}
      <section id="moe-contact" className="py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl text-gray-900">Get in Touch with MathRise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to start your UAE MOE mathematics learning journey? Contact us today for a free demo class
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Methods */}
            <div className="space-y-6">
              <h3 className="text-2xl text-gray-900 mb-6">Contact Us</h3>
              
              {/* Phone */}
              <a
                href="tel:+918300757769"
                className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-2 border-gray-200 hover:border-blue-500"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-1">Call us directly</p>
                  <p className="text-xl text-gray-900">+91 8300757769</p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918300757769?text=Hello!%20I'm%20interested%20in%20learning%20more%20about%20MathRise%20online%20tutoring."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-2 border-gray-200 hover:border-green-500"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-1">Message us on WhatsApp</p>
                  <p className="text-xl text-gray-900">+91 8300757769</p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:info@mathrise.com"
                className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-2 border-gray-200 hover:border-purple-500"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-1">Send us an email</p>
                  <p className="text-xl text-gray-900">info@mathrise.com</p>
                </div>
              </a>
            </div>

            {/* Stay Connected */}
            <div className="space-y-6">
              <h3 className="text-2xl text-gray-900 mb-6">Stay Connected & Updated</h3>
              
              <div className="bg-white rounded-2xl shadow-sm p-8 border-2 border-gray-200">
                <p className="text-gray-600 mb-6">
                  Follow us on social media to stay updated with the latest news, tips, and educational content from MathRise.
                </p>
                
                <div className="space-y-4">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/people/MathRise-Online-Tuition/61582614218146/?rdid=dChLq764AEqHNXoi&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BfVgY4rTC%2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Facebook className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">Facebook</p>
                      <p className="text-gray-600 text-sm">@MathRise Online Tuition</p>
                    </div>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/mathrise.online/?igsh=Y2R2aG9kdG45cTBm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">Instagram</p>
                      <p className="text-gray-600 text-sm">@mathrise.online</p>
                    </div>
                  </a>

                  {/* YouTube */}
                  <a
                    href="https://www.youtube.com/@mathriseonline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                      <Youtube className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">YouTube</p>
                      <p className="text-gray-600 text-sm">@mathriseonline</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="bg-white rounded-2xl shadow-sm p-8 border-2 border-gray-200 text-center">
            <h4 className="text-xl text-gray-900 mb-3">Our Office</h4>
            <p className="text-gray-600">
              161, Park Street, HMS Colony, Madurai, Tamil Nadu - 625016, India
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}