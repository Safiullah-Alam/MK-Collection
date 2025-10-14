import ProductCard from "./ProductCard";

export default function ProductSection() {
  const products = [
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie1.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie2.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie3.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie4.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie5.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie6.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie7.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie8.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie9.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie10.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie11.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie12.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie13.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie14.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie15.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie16.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie17.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie18.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie19.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie20.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie21.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie22.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie23.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie24.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie25.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie26.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie27.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie28.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie29.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie30.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie31.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie32.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie33.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    },
    {
      name: "Grey Stylish Hoddie",
      image: "/products/Hoddie34.jpeg",
      oldPrice: "1200",
      newPrice: "960",
    }
    
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Our Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <ProductCard key={i} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
