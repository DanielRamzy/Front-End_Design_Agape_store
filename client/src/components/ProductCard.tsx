import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  colors: string[];
  featured?: boolean;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  image,
  colors,
  featured = false,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-lg bg-white shadow-md hover:shadow-xl transition-shadow duration-300 ${
        featured ? 'col-span-2 row-span-2 md:col-span-1 md:row-span-1' : ''
      }`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-secondary/30 aspect-square md:aspect-auto">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {featured && (
          <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        {/* Color Swatches */}
        <div className="flex gap-2 mb-4">
          {colors.map((color) => (
            <div
              key={color}
              className="w-6 h-6 rounded-full border-2 border-border hover:border-primary transition-colors cursor-pointer"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">${price}</span>
          <Button
            variant="default"
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            View
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
