import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Inicio", path: "/" },
  { name: "Productos", path: "/productos" },
  { name: "Ofertas", path: "/ofertas" },
  { name: "Contacto", path: "/contact" },
];

export const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="hidden md:block border-b bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "px-6 py-3 text-sm font-medium transition-colors hover:text-primary relative",
                location.pathname === item.path
                  ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                  : "text-foreground/70"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};
