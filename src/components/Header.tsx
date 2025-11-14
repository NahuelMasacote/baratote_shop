import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Heart, ShoppingCart, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/baratote-logo.jpg";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center hover-scale">
            <img src={logo} alt="El Baratote" className="h-12 w-12 md:h-16 md:w-16 object-contain rounded-lg" />
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar productos..."
                className="pl-10 pr-4 w-full bg-muted/50 border-border/50 focus:bg-background transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 md:gap-6">
            {/* Favorites - Hidden on mobile */}
            <Link to="/favoritos" className="hidden md:flex flex-col items-center gap-1 hover:text-primary transition-colors">
              <Heart className="h-5 w-5" />
              <span className="text-xs">Favoritos</span>
            </Link>

            {/* Login */}
            <Link to="/auth" className="flex flex-col items-center gap-1 hover:text-primary transition-colors">
              <User className="h-5 w-5" />
              <span className="text-xs hidden md:block">Ingresar</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="flex flex-col items-center gap-1 hover:text-primary transition-colors relative">
              <div className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs hidden md:block">Carrito</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar productos..."
              className="pl-10 pr-4 w-full bg-muted/50"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t mt-2 pt-4 animate-fade-in">
            <nav className="flex flex-col gap-2">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Inicio</Button>
              </Link>
              <Link to="/productos" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Productos</Button>
              </Link>
              <Link to="/ofertas" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Ofertas</Button>
              </Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">Contacto</Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
