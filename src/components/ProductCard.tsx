import { ShoppingCart, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  discount?: number;
}

export const ProductCard = ({ name, price, originalPrice, image, discount }: ProductCardProps) => {
  const hasDiscount = discount && discount > 0;

  return (
    <Card className="group overflow-hidden hover:shadow-medium transition-all duration-300 hover-lift">
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <img 
          src={image} 
          alt={name} 
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
        />
        
        {hasDiscount && (
          <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">
            -{discount}%
          </Badge>
        )}
        
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-4">
        <h3 className="font-medium mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {name}
        </h3>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl font-bold text-primary">
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <Button className="w-full" size="sm">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Agregar al carrito
        </Button>
      </div>
    </Card>
  );
};
