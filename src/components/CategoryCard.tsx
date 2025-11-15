import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import React from "react";

interface CategoryCardProps {
  name: string;
  icon: LucideIcon | React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
  link: string;
}

export const CategoryCard = ({ name, icon: Icon, color, link }: CategoryCardProps) => {
  return (
    <Link to={link}>
      <Card className="group overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-medium transition-all duration-300 hover-lift cursor-pointer">
        <div className="p-6 flex flex-col items-center text-center gap-4">
          <div 
            className={`p-4 rounded-2xl ${color} group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon className="h-8 w-8 text-white" />
          </div>
          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
            {name}
          </h3>
        </div>
      </Card>
    </Link>
  );
};
