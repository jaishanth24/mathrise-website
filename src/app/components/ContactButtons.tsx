import { MessageCircle, Phone } from "lucide-react";
import { Button } from "./ui/button";

export function ContactButtons() {
  const phoneNumber = "+918300757769";
  const whatsappNumber = "918300757769";
  const whatsappMessage = "Hello! I'm interested in learning more about MathRise online tutoring.";

  return (
    <div className="flex flex-wrap gap-4">
      <Button
        size="lg"
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8"
        onClick={() => window.location.href = `tel:${phoneNumber}`}
      >
        <Phone className="w-5 h-5 mr-2" />
        Call Now
      </Button>
      <Button
        size="lg"
        className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-8"
        onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')}
      >
        <MessageCircle className="w-5 h-5 mr-2" />
        WhatsApp
      </Button>
    </div>
  );
}
