import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
        <div className="inline-block">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <Sparkles className="w-5 h-5" />
            <span>Limited Time Offer</span>
          </div>
        </div>
        
        <h2 className="text-4xl md:text-5xl leading-tight">
          Start Your Learning Journey With MathRise
        </h2>
        
        <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Give your child the gift of mathematical excellence. Book a free demo class 
          today and experience the MathRise difference firsthand.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-lg px-8 shadow-xl" onClick={scrollToContact}>
            Book Free Demo Class
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-white text-[rgb(0,0,0)] hover:bg-white/10 rounded-lg px-8" onClick={scrollToContact}>
            Contact Us Now
          </Button>
        </div>
        
        <div className="pt-8 flex flex-wrap justify-center gap-8 text-blue-100">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Satisfaction guaranteed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}