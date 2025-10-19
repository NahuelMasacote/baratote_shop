import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { TrendingDown, Clock } from "lucide-react";

const offerProducts = [
  {
    name: "Pack de Arroz Premium 1kg x 3 unidades",
    price: 2499.99,
    originalPrice: 3200,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop",
    discount: 22
  },
  {
    name: "Detergente Concentrado 3L",
    price: 1299.50,
    originalPrice: 1600,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&h=500&fit=crop",
    discount: 19
  },
  {
    name: "Gaseosa Cola 2.25L x 6",
    price: 4500,
    originalPrice: 5400,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&h=500&fit=crop",
    discount: 17
  },
  {
    name: "Aceite de Oliva Extra Virgen 500ml",
    price: 3200,
    originalPrice: 4000,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&h=500&fit=crop",
    discount: 20
  },
  {
    name: "Pack Papel Higiénico x 12",
    price: 2100,
    originalPrice: 2800,
    image: "https://images.unsplash.com/photo-1584556326561-c8746083993b?w=500&h=500&fit=crop",
    discount: 25
  },
  {
    name: "Shampoo Premium 1L x 2",
    price: 1800,
    originalPrice: 2400,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500&h=500&fit=crop",
    discount: 25
  },
];

const Ofertas = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-gradient-to-r from-destructive to-primary text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <TrendingDown className="h-12 w-12" />
              <h1 className="text-4xl md:text-5xl font-bold">Ofertas Increíbles</h1>
            </div>
            <p className="text-xl opacity-90 mb-6">
              Aprovechá los mejores descuentos de la semana
            </p>
            <div className="flex items-center justify-center gap-2 text-lg">
              <Clock className="h-5 w-5" />
              <span>Ofertas válidas por tiempo limitado</span>
            </div>
          </div>
        </section>

        {/* Discount Banner */}
        <section className="bg-muted/50 border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-wrap gap-4 justify-center">
              <Badge variant="destructive" className="text-lg px-6 py-3">
                Hasta 25% OFF
              </Badge>
              <Badge variant="secondary" className="text-lg px-6 py-3">
                Envío gratis en compras mayoristas
              </Badge>
              <Badge variant="outline" className="text-lg px-6 py-3">
                Precios especiales
              </Badge>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Productos en Oferta
            </h2>
            <p className="text-muted-foreground">
              {offerProducts.length} productos con descuentos especiales
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {offerProducts.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              ¿Buscás precios mayoristas?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Contactanos para recibir una cotización personalizada en compras al por mayor
            </p>
            <a 
              href="https://wa.me/5493704904471" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-success text-success-foreground px-8 py-3 font-semibold hover:bg-success/90 transition-colors"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Ofertas;
