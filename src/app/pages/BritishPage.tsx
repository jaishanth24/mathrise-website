import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { BookOpen, Users, Award, Target, CheckCircle2, GraduationCap, FileText, BarChart, Phone, MessageCircle, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import { GradeSelector } from "../components/GradeSelector";
import { ContactButtons } from "../components/ContactButtons";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export function BritishPage() {
  const scrollToContact = () => {
    const element = document.getElementById('british-contact');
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
              British Curriculum Maths Tutor in Saudi Arabia – Learn with MathRise
            </h1>
            <p className="text-xl text-gray-600">
              Master British National Curriculum mathematics with expert tutors. Comprehensive online classes aligned with UK standards for students in Saudi Arabia and the Middle East.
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

      {/* British Curriculum Overview */}
      <section id="british-curriculum" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl text-gray-900">British Curriculum Overview</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the UK National Curriculum framework
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all">
              <CardContent className="pt-8 pb-8 space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900 mb-3">Curriculum Stages</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Key Stage 1 (Ages 5-7)</li>
                    <li>• Key Stage 2 (Ages 7-11)</li>
                    <li>• Key Stage 3 (Ages 11-14)</li>
                    <li>• Key Stage 4 (Ages 14-16)</li>
                    <li>• Key Stage 5 (Ages 16-18)</li>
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
                  <h3 className="text-2xl text-gray-900 mb-3">Assessment & Qualifications</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• SATs (Key Stage 2)</li>
                    <li>• GCSE (Key Stage 4)</li>
                    <li>• A-Level (Key Stage 5)</li>
                    <li>• Formative assessments</li>
                    <li>• Progress monitoring</li>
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
                  <h3 className="text-2xl text-gray-900 mb-3">Learning Resources</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• UK curriculum textbooks</li>
                    <li>• White Rose Maths</li>
                    <li>• CGP revision guides</li>
                    <li>• Past examination papers</li>
                    <li>• Interactive resources</li>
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
            <h2 className="text-4xl text-gray-900">Our Online British Curriculum Maths Tutor Approach at MathRise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Teaching methodology aligned with UK educational standards
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">UK Standards</h3>
              <p className="text-gray-600">
                Teaching aligned with National Curriculum objectives and attainment targets
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Live Classes</h3>
              <p className="text-gray-600">
                Interactive one-on-one sessions with experienced British curriculum tutors
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Personalized Plans</h3>
              <p className="text-gray-600">
                Customized learning paths based on individual student needs and goals
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Exam Preparation</h3>
              <p className="text-gray-600">
                Focused preparation for SATs, GCSE, and A-Level examinations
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
              Excellence in British Curriculum mathematics education
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">UK-Trained Tutors</h3>
                <p className="text-gray-600">Teachers familiar with British educational system</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">All Key Stages</h3>
                <p className="text-gray-600">Comprehensive coverage from KS1 to KS5</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Mastery Approach</h3>
                <p className="text-gray-600">Deep understanding before moving to next concepts</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Quality Resources</h3>
                <p className="text-gray-600">Access to UK-standard materials and practice papers</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Flexible Schedule</h3>
                <p className="text-gray-600">Classes that fit your family's timetable</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Progress Tracking</h3>
                <p className="text-gray-600">Detailed reports aligned with UK assessment criteria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get in Touch with MathRise */}
      <section id="british-contact" className="py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl text-gray-900">Get in Touch with MathRise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to start your British Curriculum mathematics learning journey? Contact us today for a free demo class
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