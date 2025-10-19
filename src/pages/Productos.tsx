import { useState } from "react";
import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { SlidersHorizontal } from "lucide-react";

const categories = [
  "Todos",
  "Bazar",
  "Comestibles",
  "Bebidas",
  "Electricidad",
  "Limpieza",
  "Plásticos",
  "Saludable"
];

const products = [
  {
    name: "Pack de Arroz Premium 1kg x 3 unidades",
    price: 2499.99,
    originalPrice: 3200,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop",
    discount: 22,
    category: "Comestibles"
  },
  {
    name: "Aceite de Girasol 900ml",
    price: 1850,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&h=500&fit=crop",
    category: "Comestibles"
  },
  {
    name: "Detergente Concentrado 3L",
    price: 1299.50,
    originalPrice: 1600,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&h=500&fit=crop",
    discount: 19,
    category: "Limpieza"
  },
  {
    name: "Pack de Café Molido x 2",
    price: 3200,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&h=500&fit=crop",
    category: "Comestibles"
  },
  {
    name: "Lavandina 1L",
    price: 890,
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=500&h=500&fit=crop",
    category: "Limpieza"
  },
  {
    name: "Gaseosa Cola 2.25L x 6",
    price: 4500,
    originalPrice: 5400,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500&h=500&fit=crop",
    discount: 17,
    category: "Bebidas"
  },
  {
    name: "Yogurt Natural Orgánico 500g",
    price: 1250,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=500&fit=crop",
    category: "Saludable"
  },
  {
    name: "Bolsas de Basura 50L x 20",
    price: 1100,
    image: "https://images.unsplash.com/photo-1604762511242-1e562cd97ec1?w=500&h=500&fit=crop",
    category: "Plásticos"
  },
];

const Productos = () => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter(product => 
    (selectedCategory === "Todos" || product.category === selectedCategory) &&
    product.price >= priceRange[0] &&
    product.price <= priceRange[1]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Todos los Productos</h1>
          <p className="text-muted-foreground">Explorá nuestro catálogo completo</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24 space-y-6">
              {/* Mobile Filter Toggle */}
              <div className="lg:hidden">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  {showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
                </Button>
              </div>

              {/* Category Filter */}
              <div>
                <h3 className="font-semibold mb-4">Categorías</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-semibold mb-4">Rango de Precio</h3>
                <div className="space-y-4">
                  <Slider
                    min={0}
                    max={10000}
                    step={100}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <p className="text-muted-foreground">
                {filteredProducts.length} productos encontrados
              </p>
              
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  Filtros
                </Button>
                
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Destacados</SelectItem>
                    <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                    <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                    <SelectItem value="name">Nombre A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  No se encontraron productos con los filtros seleccionados
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Productos;
