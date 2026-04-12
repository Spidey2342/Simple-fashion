import { button } from "framer-motion/client"
import { categories } from "../types/fashion"


function Categories() {
  return (
    <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
<div className="flex gap-3 min-w-max py-2">
{categories.map((category)=>(
    <button
    key={category}
  
    className="px-5 py-2 bg-amber-500 text-secondary-foreground rounded-full whitespace-nowrap hover:bg-amber-700 hover:text-primary-foreground transition-colors"
    >
{category}
    </button>
))}
</div>
    </div>
  )
}

export default Categories