import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "figma:asset/6806b0736b7777c87c7a1fd2013f4e9196efa468.png";
import { useNavigation } from "../context/NavigationContext";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { navigateTo } = useNavigation();

  const scrollToTop = () => {
    navigateTo('home');
  };

  const scrollToSection = (sectionId: string) => {
    navigateTo('home');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={scrollToTop}>
            <img src={logo} alt="MathRise Logo" className="h-12 w-auto" />
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Home</a>
            <a href="#curriculum" onClick={(e) => { e.preventDefault(); scrollToSection('curriculum'); }} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Curriculum</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">About</a>
            <a href="#reviews" onClick={(e) => { e.preventDefault(); scrollToSection('reviews'); }} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Reviews</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Contact</a>
          </nav>
          
          <div className="hidden md:flex items-center gap-3">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg" onClick={() => scrollToSection('contact')}>
              Get Started
            </Button>
          </div>
          
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {mobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 space-y-3 border-t border-gray-100 mt-4">
            <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); setMobileMenuOpen(false); }} className="block text-gray-700 hover:text-blue-600 transition-colors py-2 cursor-pointer">Home</a>
            <a href="#curriculum" onClick={(e) => { e.preventDefault(); scrollToSection('curriculum'); setMobileMenuOpen(false); }} className="block text-gray-700 hover:text-blue-600 transition-colors py-2 cursor-pointer">Curriculum</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); setMobileMenuOpen(false); }} className="block text-gray-700 hover:text-blue-600 transition-colors py-2 cursor-pointer">About</a>
            <a href="#reviews" onClick={(e) => { e.preventDefault(); scrollToSection('reviews'); setMobileMenuOpen(false); }} className="block text-gray-700 hover:text-blue-600 transition-colors py-2 cursor-pointer">Reviews</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); setMobileMenuOpen(false); }} className="block text-gray-700 hover:text-blue-600 transition-colors py-2 cursor-pointer">Contact</a>
            <div className="flex flex-col gap-2 pt-2">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg" onClick={() => { scrollToSection('contact'); setMobileMenuOpen(false); }}>Get Started</Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}