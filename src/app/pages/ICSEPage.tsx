import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { BookOpen, Users, Award, Target, CheckCircle2, GraduationCap, FileText, BarChart } from "lucide-react";
import { GradeSelector } from "../components/GradeSelector";
import { ContactButtons } from "../components/ContactButtons";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Phone, MessageCircle, Mail, Facebook, Instagram, Youtube } from "lucide-react";

export function ICSEPage() {
  const scrollToContact = () => {
    const element = document.getElementById('icse-contact');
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
              Online ICSE Maths Tutor in Saudi Arabia – Learn Smarter with MathRise
            </h1>
            <p className="text-xl text-gray-600">
              Excel in ICSE mathematics with expert tutors specializing in CISCE curriculum. Comprehensive online coaching for students across Saudi Arabia and the Middle East.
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

      {/* ICSE Curriculum Overview */}
      <section id="icse-curriculum" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl text-gray-900">ICSE Curriculum Overview</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive understanding of the ICSE education system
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
                    <li>• CISCE examination board</li>
                    <li>• Classes 1-9</li>
                    <li>• English medium instruction</li>
                    <li>• Comprehensive syllabus</li>
                    <li>• Application-focused learning</li>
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
                  <h3 className="text-2xl text-gray-900 mb-3">Assessment & Evaluation</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Internal assessments</li>
                    <li>• Theory and practical evaluation</li>
                    <li>• Detailed analytical approach</li>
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
                  <h3 className="text-2xl text-gray-900 mb-3">Textbooks & Resources</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Standard ICSE textbooks</li>
                    <li>• Concise Mathematics</li>
                    <li>• ML Aggarwal reference</li>
                    <li>• Previous year papers</li>
                    <li>• Practice worksheets</li>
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
            <h2 className="text-4xl text-gray-900">Our ICSE Teaching Method</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Structured approach for ICSE mathematics excellence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Detailed Coverage</h3>
              <p className="text-gray-600">
                In-depth teaching of all ICSE mathematics topics with examples
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Individual Attention</h3>
              <p className="text-gray-600">
                Personalized one-on-one sessions focused on your learning needs
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Practice-Oriented</h3>
              <p className="text-gray-600">
                Extensive problem-solving practice from textbooks and sample papers
              </p>
            </div>

            <div className="space-y-4 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">Concept Mastery</h3>
              <p className="text-gray-600">
                Building strong mathematical foundation through clear explanations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose MathRise */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl text-gray-900">Why Choose MathRise for ICSE Maths</h2>
            <p className="text-xl text-gray-600">
              Trusted partner for ICSE mathematics success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">ICSE Expert Tutors</h3>
                <p className="text-gray-600">Teachers with extensive ICSE curriculum experience</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Complete Syllabus</h3>
                <p className="text-gray-600">Chapter-wise coverage aligned with CISCE requirements</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Regular Assessments</h3>
                <p className="text-gray-600">Continuous evaluation to track progress and improvement</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Doubt Clearing</h3>
                <p className="text-gray-600">Dedicated time for questions and concept clarification</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Flexible Timings</h3>
                <p className="text-gray-600">Schedule classes according to your convenience</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Parent Updates</h3>
                <p className="text-gray-600">Regular reports on student progress and performance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get in Touch with MathRise */}
      <section id="icse-contact" className="py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl text-gray-900">Get in Touch with MathRise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to start your ICSE mathematics learning journey? Contact us today for a free demo class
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