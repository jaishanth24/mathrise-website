import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-3xl p-8 md:p-12 border-2 border-blue-100">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto">
              <Mail className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-3xl md:text-4xl text-gray-900">Stay Updated</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Subscribe to receive tips, updates, and exclusive offers from MathRise
            </p>
            
            <div className="max-w-xl mx-auto space-y-4">
              <div className="grid md:grid-cols-2 gap-3">
                <Input 
                  placeholder="Your Name" 
                  className="bg-white border-gray-200 rounded-lg h-12"
                />
                <Input 
                  placeholder="Phone Number" 
                  className="bg-white border-gray-200 rounded-lg h-12"
                />
              </div>
              <div className="flex gap-3">
                <Input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-white border-gray-200 rounded-lg h-12 flex-1"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8 h-12">
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-gray-500">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
