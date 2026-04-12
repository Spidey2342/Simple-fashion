import { Link } from "react-router-dom";
import type { Product } from "../types/fashion";

interface ProductCardProps{
    product: Product;
    showButton?: boolean;
}

function Products({product, showButton=true }: ProductCardProps) {
  return (
    <div className="group">
        <Link to={`/product/${product.id}`}>
        <div>
            <img src={product.image} 
            alt={product.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        </Link>
        <div className="space-y-1">
<Link to={`/product/${product.id}`}>
<h3
className="font-medium text-sm line-clamp-1 group-hover:text-accent transition-colors"
>{product.name}</h3>
</Link>
<div className="flex items-center justify-between">
<p>GHS{product.price}</p>
{showButton && (
    <Link
     to={`/product/${product.id}`}
    className="text-xs px-3 py-1.5 bg-primary text-primary-foreground rounded-full hover:bg-accent hover:text-accent-foreground transition-colors">
        Order Now
    </Link>
)}
</div>

        </div>
    </div>
  )
}

export default Products