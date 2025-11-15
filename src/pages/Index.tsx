import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { 
  ShoppingBasket, 
  Coffee, 
  Sparkles, 
  Package, 
  ArrowRight,
  TrendingDown
} from "lucide-react";
import { GroceryIcon, ElectricityIcon, HealthyIcon } from "@/components/icons/CustomIcons";

const categories = [
  { name: "Bazar", icon: ShoppingBasket, color: "bg-primary", link: "/productos?cat=bazar" },
  { name: "Comestibles", icon: GroceryIcon, color: "bg-secondary", link: "/productos?cat=comestibles" },
  { name: "Bebidas", icon: Coffee, color: "bg-accent", link: "/productos?cat=bebidas" },
  { name: "Electricidad", icon: ElectricityIcon, color: "bg-success", link: "/productos?cat=electricidad" },
  { name: "Limpieza", icon: Sparkles, color: "bg-primary", link: "/productos?cat=limpieza" },
  { name: "Plásticos", icon: Package, color: "bg-secondary", link: "/productos?cat=plasticos" },
  { name: "Saludable", icon: HealthyIcon, color: "bg-success", link: "/productos?cat=saludable" },
];

const featuredProducts = [
  {
    name: "Pack de Arroz Premium 1kg x 3 unidades",
    price: 2499.99,
    originalPrice: 3200,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop",
    discount: 22
  },
  {
    name: "Aceite de Girasol 900ml",
    price: 1850,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&h=500&fit=crop",
  },
  {
    name: "Detergente Concentrado 3L",
    price: 1299.50,
    originalPrice: 1600,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&h=500&fit=crop",
    discount: 19
  },
  {
    name: "Pack de Café Molido x 2",
    price: 3200,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&h=500&fit=crop",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
          <div className="container mx-auto px-4 py-16 md:py-24 relative">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                De los baratos, <span className="gradient-text">¡el más grandote!</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Encontrá todo lo que necesitás para tu hogar y negocio a los mejores precios.
                Compra al por menor o al por mayor.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="group">
                  Ver Ofertas
                  <TrendingDown className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline">
                  Explorar Productos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestras Categorías</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explorá nuestra amplia variedad de productos organizados por categoría
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.name} {...category} />
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Productos Destacados</h2>
                <p className="text-muted-foreground">Los mejores precios de la semana</p>
              </div>
              <Button variant="outline" className="hidden md:inline-flex">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>

            <div className="text-center mt-8 md:hidden">
              <Button variant="outline" className="w-full">
                Ver todos los productos
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Necesitás atención personalizada?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Nuestro equipo está listo para ayudarte con tus compras mayoristas o cualquier consulta
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              className="group"
              asChild
            >
              <a href="https://wa.me/5493704904471" target="_blank" rel="noopener noreferrer">
                Contactar por WhatsApp
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
