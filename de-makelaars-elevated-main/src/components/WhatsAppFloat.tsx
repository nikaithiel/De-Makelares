import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/31000000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 pl-4 pr-5 py-3 rounded-full bg-foreground text-background shadow-elegant hover:bg-gold transition-all duration-500"
    >
      <MessageCircle size={18} />
      <span className="text-sm tracking-wide hidden sm:inline">Stel een vraag</span>
    </a>
  );
}
