
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  sizes: string[];
  color: string;
  images: string[];
}
export const products: Product[] = [
  {
    id: "1",
    name: "Rose Elegance Midi",
    price: 250,
    image: "https://images.unsplash.com/photo-1763152608881-67c80e52d0fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGluayUyMGRyZXNzJTIwd29tYW4lMjBmYXNoaW9ufGVufDF8fHx8MTc3NTE2NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Dresses",
    description: "A stunning rose-colored midi dress perfect for any occasion. Features a flattering silhouette and elegant design.",
    sizes: ["S", "M", "L", "XL"],
    color: "Pink",
    images: [
      "https://images.unsplash.com/photo-1763152608881-67c80e52d0fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGluayUyMGRyZXNzJTIwd29tYW4lMjBmYXNoaW9ufGVufDF8fHx8MTc3NTE2NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1763152608881-67c80e52d0fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGluayUyMGRyZXNzJTIwd29tYW4lMjBmYXNoaW9ufGVufDF8fHx8MTc3NTE2NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "2",
    name: "Summer Breeze Casual",
    price: 180,
    image: "https://images.unsplash.com/photo-1770364019604-fd4ccecf4076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzdW1tZXIlMjBkcmVzcyUyMHdvbWFufGVufDF8fHx8MTc3NTE2NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Casual",
    description: "Light and airy casual dress perfect for warm weather. Comfortable fit with a relaxed style.",
    sizes: ["S", "M", "L"],
    color: "Blue",
    images: [
      "https://images.unsplash.com/photo-1770364019604-fd4ccecf4076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzdW1tZXIlMjBkcmVzcyUyMHdvbWFufGVufDF8fHx8MTc3NTE2NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770364019604-fd4ccecf4076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzdW1tZXIlMjBkcmVzcyUyMHdvbWFufGVufDF8fHx8MTc3NTE2NjQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "3",
    name: "Evening Glamour Gown",
    price: 450,
    image: "https://images.unsplash.com/photo-1770344327399-0f5bb1f93756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMGV2ZW5pbmclMjBkcmVzcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc1MTY2NDgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Party",
    description: "Sophisticated evening gown perfect for special occasions and parties. Elegant design with premium fabric.",
    sizes: ["S", "M", "L"],
    color: "Black",
    images: [
      "https://images.unsplash.com/photo-1770344327399-0f5bb1f93756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMGV2ZW5pbmclMjBkcmVzcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc1MTY2NDgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770344327399-0f5bb1f93756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMGV2ZW5pbmclMjBkcmVzcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc1MTY2NDgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "4",
    name: "Professional Power Dress",
    price: 320,
    image: "https://images.unsplash.com/photo-1770364020204-102331b625ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3ZWFyJTIwZHJlc3MlMjBwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3NzUxNjY0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Office Wear",
    description: "Sleek and professional dress ideal for the office. Combines comfort with a polished appearance.",
    sizes: ["S", "M", "L", "XL"],
    color: "Navy",
    images: [
      "https://images.unsplash.com/photo-1770364020204-102331b625ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3ZWFyJTIwZHJlc3MlMjBwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3NzUxNjY0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770364020204-102331b625ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3ZWFyJTIwZHJlc3MlMjBwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3NzUxNjY0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "5",
    name: "Floral Paradise",
    price: 220,
    image: "https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBzdW1tZXIlMjBkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzc1MDUxNzM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Casual",
    description: "Beautiful floral print dress perfect for summer outings. Vibrant colors and comfortable fit.",
    sizes: ["S", "M", "L"],
    color: "Multicolor",
    images: [
      "https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBzdW1tZXIlMjBkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzc1MDUxNzM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBzdW1tZXIlMjBkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzc1MDUxNzM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "6",
    name: "Red Carpet Ready",
    price: 380,
    image: "https://images.unsplash.com/photo-1729146768776-8356708e907d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBjb2NrdGFpbCUyMGRyZXNzJTIwd29tYW58ZW58MXx8fHwxNzc1MTY2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Party",
    description: "Stunning red cocktail dress that turns heads. Perfect for special events and celebrations.",
    sizes: ["S", "M", "L"],
    color: "Red",
    images: [
      "https://images.unsplash.com/photo-1729146768776-8356708e907d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBjb2NrdGFpbCUyMGRyZXNzJTIwd29tYW58ZW58MXx8fHwxNzc1MTY2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1729146768776-8356708e907d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBjb2NrdGFpbCUyMGRyZXNzJTIwd29tYW58ZW58MXx8fHwxNzc1MTY2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "7",
    name: "White Dream Maxi",
    price: 290,
    image: "https://images.unsplash.com/photo-1717087932803-134ad1d78756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMG1heGklMjBkcmVzcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc1MTY2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Dresses",
    description: "Elegant white maxi dress with timeless appeal. Flows beautifully and perfect for any formal occasion.",
    sizes: ["S", "M", "L", "XL"],
    color: "White",
    images: [
      "https://images.unsplash.com/photo-1717087932803-134ad1d78756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMG1heGklMjBkcmVzcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc1MTY2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1717087932803-134ad1d78756?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMG1heGklMjBkcmVzcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc1MTY2NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "8",
    name: "Executive Chic",
    price: 340,
    image: "https://images.unsplash.com/photo-1615348411055-3492a2c76ca2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRyZXNzJTIwd29tZW4lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc1MTY2NDg1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Office Wear",
    description: "Sophisticated business dress that exudes confidence. Tailored fit for the modern professional woman.",
    sizes: ["S", "M", "L"],
    color: "Gray",
    images: [
      "https://images.unsplash.com/photo-1615348411055-3492a2c76ca2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRyZXNzJTIwd29tZW4lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc1MTY2NDg1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1615348411055-3492a2c76ca2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRyZXNzJTIwd29tZW4lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc1MTY2NDg1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  },
  {
    id: "9",
    name: "Heritage Elegance",
    price: 400,
    image: "https://images.unsplash.com/photo-1730140322846-e6be13da2ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc3NTE2NjQ4NXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Dresses",
    description: "Elegant dress celebrating African fashion with contemporary style. A perfect blend of tradition and modernity.",
    sizes: ["S", "M", "L", "XL"],
    color: "Brown",
    images: [
      "https://images.unsplash.com/photo-1730140322846-e6be13da2ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc3NTE2NjQ4NXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1730140322846-e6be13da2ce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc3NTE2NjQ4NXww&ixlib=rb-4.1.0&q=80&w=1080",
    ]
  }
];
export const categories = ["Tshirt", "Pant", "Dress","Jacket"];