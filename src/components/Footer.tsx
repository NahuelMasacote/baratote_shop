import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/baratote-logo.jpg";

export const Footer = () => {
  const whatsappNumber = "+5493704904471";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\+/g, '')}`;

  return (
    <footer className="bg-muted/50 border-t mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <img src={logo} alt="El Baratote" className="h-16 w-16 object-contain rounded-lg mb-4" />
            <h3 className="font-bold text-xl mb-2">El Baratote</h3>
            <p className="text-muted-foreground text-sm">
              De los baratos, ¡el más grandote! Tu tienda de confianza para todo lo que necesitas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/productos" className="text-muted-foreground hover:text-primary transition-colors">Productos</a></li>
              <li><a href="/ofertas" className="text-muted-foreground hover:text-primary transition-colors">Ofertas</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-semibold mb-4">Contáctanos</h4>
            
            {/* WhatsApp */}
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-success transition-colors mb-4"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Atención personalizada</span>
            </a>

            {/* Social Media */}
            <div className="flex gap-3">
              <Button 
                size="icon" 
                variant="outline" 
                className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                asChild
              >
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <Facebook className="h-4 w-4" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                asChild
              >
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} El Baratote. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
