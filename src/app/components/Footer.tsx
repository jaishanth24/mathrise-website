import { Facebook, Instagram, Mail, Phone, MapPin, MessageCircle, Youtube } from "lucide-react";
import logo from "figma:asset/6806b0736b7777c87c7a1fd2013f4e9196efa468.png";
import { useNavigation } from "../context/NavigationContext";

export function Footer() {
  const whatsappNumber = "918300757769";
  const { navigateTo } = useNavigation();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    // First navigate to home page
    navigateTo('home');
    // Then scroll to section after a short delay
    setTimeout(() => scrollToSection(sectionId), 100);
  };

  const handleCurriculumClick = (e: React.MouseEvent<HTMLAnchorElement>, page: 'cbse' | 'icse' | 'igcse' | 'british' | 'moe-uae') => {
    e.preventDefault();
    navigateTo(page);
  };
  
  const handlePolicyClick = (e: React.MouseEvent<HTMLAnchorElement>, policy: 'privacy' | 'terms' | 'cookies') => {
    e.preventDefault();
    navigateTo(policy);
  };
  
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="MathRise Logo" className="h-12 w-auto" />
            </div>
            <p className="text-gray-400 leading-relaxed">
              Empowering students across Saudi Arabia and the Middle East with world-class 
              mathematics education through personalized online tutoring.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/people/MathRise-Online-Tuition/61582614218146/?rdid=dChLq764AEqHNXoi&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BfVgY4rTC%2F" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/mathrise.online/?igsh=Y2R2aG9kdG45cTBm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@mathriseonline" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="mailto:info@mathrise.com" className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" onClick={(e) => handleQuickLinkClick(e, 'about')} className="hover:text-blue-400 transition-colors cursor-pointer">About MathRise</a></li>
              <li><a href="#features" onClick={(e) => handleQuickLinkClick(e, 'features')} className="hover:text-blue-400 transition-colors cursor-pointer">Our Tutors</a></li>
              <li><a href="#curriculum" onClick={(e) => handleQuickLinkClick(e, 'curriculum')} className="hover:text-blue-400 transition-colors cursor-pointer">Curriculum</a></li>
              <li><a href="#contact" onClick={(e) => handleQuickLinkClick(e, 'contact')} className="hover:text-blue-400 transition-colors cursor-pointer">Pricing</a></li>
              <li><a href="#how-it-works" onClick={(e) => handleQuickLinkClick(e, 'how-it-works')} className="hover:text-blue-400 transition-colors cursor-pointer">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Curriculum</h4>
            <ul className="space-y-3">
              <li><a href="#cbse" onClick={(e) => handleCurriculumClick(e, 'cbse')} className="hover:text-blue-400 transition-colors cursor-pointer">CBSE</a></li>
              <li><a href="#icse" onClick={(e) => handleCurriculumClick(e, 'icse')} className="hover:text-blue-400 transition-colors cursor-pointer">ICSE</a></li>
              <li><a href="#igcse" onClick={(e) => handleCurriculumClick(e, 'igcse')} className="hover:text-blue-400 transition-colors cursor-pointer">IGCSE</a></li>
              <li><a href="#british" onClick={(e) => handleCurriculumClick(e, 'british')} className="hover:text-blue-400 transition-colors cursor-pointer">British Curriculum</a></li>
              <li><a href="#moe-uae" onClick={(e) => handleCurriculumClick(e, 'moe-uae')} className="hover:text-blue-400 transition-colors cursor-pointer">MOE (UAE)</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-400" />
                <div>
                  <div className="text-white">Email</div>
                  <a href="mailto:info@mathrise.com" className="hover:text-blue-400 transition-colors">
                    info@mathrise.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-400" />
                <div>
                  <div className="text-white">Phone</div>
                  <a href="tel:+918300757769" className="hover:text-blue-400 transition-colors">
                    +91 8300757769
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-400" />
                <div>
                  <div className="text-white">Location</div>
                  <span>161, Park Street, HMS Colony, Madurai, Tamil Nadu - 625016, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-center md:text-left">
            © 2025 MathRise. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400">
            <a href="#privacy" onClick={(e) => handlePolicyClick(e, 'privacy')} className="hover:text-blue-400 transition-colors cursor-pointer">Privacy Policy</a>
            <a href="#terms" onClick={(e) => handlePolicyClick(e, 'terms')} className="hover:text-blue-400 transition-colors cursor-pointer">Terms of Service</a>
            <a href="#cookies" onClick={(e) => handlePolicyClick(e, 'cookies')} className="hover:text-blue-400 transition-colors cursor-pointer">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}