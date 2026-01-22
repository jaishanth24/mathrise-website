import { Mail, Phone, MessageCircle, Facebook, Instagram, Youtube } from "lucide-react";
import { Button } from "./ui/button";

export function Contact() {
  const phoneNumber = "+918300757769";
  const whatsappNumber = "918300757769";
  const whatsappMessage = "Hello! I'm interested in learning more about MathRise online tutoring.";
  const email = "info@mathrise.com";

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl text-gray-900">Get in Touch with MathRise</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to start your learning journey? Contact us today for a free demo class
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Methods */}
          <div className="space-y-6">
            <h3 className="text-2xl text-gray-900 mb-6">Contact Us</h3>
            
            {/* Phone */}
            <a
              href={`tel:${phoneNumber}`}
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
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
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
              href={`mailto:${email}`}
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
  );
}