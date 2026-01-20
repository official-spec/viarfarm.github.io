import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

export default function Products() {
  const beefProducts = [
    { name: "Cowboy Rib/Tomahawk", price: "$30.00/lb", image: "/images/beef-quality-hero.png" },
    { name: "Sirloin", price: "$18.25/lb", image: "/images/iy7mebxNNouh.jpg" },
    { name: "Filet Mignon", price: "$29.30/lb", image: "/images/beef-quality-hero.png" },
    { name: "Ground Beef", price: "$9.00/lb", image: "/images/xOViUYFkXm2B.png" },
    { name: "Steak Ums", price: "$12.00/lb", image: "/images/67T6QtfJbdRE.jpg" },
    { name: "New York Strip", price: "$24.25/lb", image: "/images/5yQcV7sE9eLU.jpg" },
    { name: "Cube Steak", price: "$9.50/lb", image: "/images/dgsbfUJlbJci.jpg" },
    { name: "Delmonico/Ribeye", price: "$28.50/lb", image: "/images/beef-quality-hero.png" },
    { name: "Denver Steak", price: "$15.70/lb", image: "/images/iy7mebxNNouh.jpg" },
    { name: "Chuck Roast", price: "$13.00/lb", image: "/images/xOViUYFkXm2B.png" },
    { name: "Beef Brisket", price: "$14.86/lb", image: "/images/67T6QtfJbdRE.jpg" },
    { name: "Liver", price: "$9.75/lb", image: "/images/5yQcV7sE9eLU.jpg" },
    { name: "Flank Steak", price: "$18.00/lb", image: "/images/dgsbfUJlbJci.jpg" },
    { name: "Skirt Steak", price: "$20.00/lb", image: "/images/beef-quality-hero.png" },
    { name: "Short Ribs", price: "$9.50/lb", image: "/images/iy7mebxNNouh.jpg" },
    { name: "Flat Iron Steak", price: "$14.50/lb", image: "/images/xOViUYFkXm2B.png" },
    { name: "London Broil", price: "$15.00/lb", image: "/images/67T6QtfJbdRE.jpg" },
    { name: "Bottom Round", price: "$12.00/lb", image: "/images/5yQcV7sE9eLU.jpg" },
    { name: "Top Round", price: "$15.00/lb", image: "/images/dgsbfUJlbJci.jpg" },
    { name: "Tongue", price: "$13.00/lb", image: "/images/beef-quality-hero.png" },
    { name: "Sliced Heart", price: "$13.00/lb", image: "/images/iy7mebxNNouh.jpg" },
    { name: "Ox Tail", price: "$13.00/lb", image: "/images/xOViUYFkXm2B.png" },
    { name: "Shoulder Steak", price: "$14.00/lb", image: "/images/67T6QtfJbdRE.jpg" },
    { name: "Ground Beef Patties", price: "$9.75/lb", image: "/images/5yQcV7sE9eLU.jpg" },
    { name: "Bones", price: "$3.50/lb", image: "/images/dgsbfUJlbJci.jpg" },
    { name: "Hanger Steak", price: "$16.50/lb", image: "/images/beef-quality-hero.png" },
    { name: "Picanha Steak", price: "$21.00/lb", image: "/images/iy7mebxNNouh.jpg" },
    { name: "Chuck Eye", price: "$14.90/lb", image: "/images/xOViUYFkXm2B.png" },
  ];

  const porkProducts = [
    { name: "Pork Butt Roast", price: "$8.50/lb", image: "/images/5yQcV7sE9eLU.jpg" },
    { name: "Pork Shoulder Roast", price: "$8.50/lb", image: "/images/67T6QtfJbdRE.jpg" },
    { name: "Bacon", price: "$16.00/lb", image: "/images/dgsbfUJlbJci.jpg" },
    { name: "Pork Chops", price: "$12.00/lb", image: "/images/beef-quality-hero.png" },
    { name: "Sausage - Loose", price: "$9.75/lb", image: "/images/iy7mebxNNouh.jpg" },
    { name: "Sausage - Link", price: "$11.75/lb", image: "/images/xOViUYFkXm2B.png" },
    { name: "Pork Ribs", price: "$9.00/lb", image: "/images/67T6QtfJbdRE.jpg" },
  ];

  const specialtyProducts = [
    { name: "Hotdogs", price: "$10.35/pack", image: "/images/dgsbfUJlbJci.jpg" },
    { name: "Stew Meat", price: "$9.75/lb", image: "/images/beef-quality-hero.png" },
    { name: "Tallow 16oz", price: "$12.00", image: "/images/iy7mebxNNouh.jpg" },
    { name: "Tallow 32oz", price: "$20.00", image: "/images/xOViUYFkXm2B.png" },
    { name: "Tallow Lotion", price: "$8.00", image: "/images/67T6QtfJbdRE.jpg" },
    { name: "Spices", price: "$16.00", image: "/images/dgsbfUJlbJci.jpg" },
  ];

  const ProductCard = ({ product, index }: { product: typeof beefProducts[0]; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
    >
      <Card className="h-full overflow-hidden border-2 border-[#D4C4A8] hover:border-[#8B3A3A] transition-all duration-300 group">
        <div className="relative h-48 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 bg-[#8B3A3A] text-white px-4 py-2 rounded-sm">
            <span className="font-body text-sm font-bold">{product.price}</span>
          </div>
        </div>
        <CardContent className="p-6 bg-white">
          <h3 className="font-body text-xl font-bold text-[#3A2F2F] mb-3">
            {product.name}
          </h3>
          <a href="/contact" className="inline-block w-full">
            <Button className="w-full font-body font-semibold tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A]">
              <ShoppingCart className="mr-2" size={18} />
              Contact to Order
            </Button>
          </a>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#F5F1E8] to-[#E8DCC8] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[url('/images/barn-rustic-texture.png')] bg-repeat opacity-20" />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-4 block">
              Premium Selection
            </span>
            <h1 className="font-body text-5xl md:text-7xl font-bold text-[#3A2F2F] mb-6">
              Beef & Pork
            </h1>
            <p className="font-body text-lg text-[#6B4423] leading-relaxed">
              All our beef and pork is raised with care on our Virginia farms. 
              Each cut is hand-selected to ensure the highest quality and flavor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Beef Products Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-4">
              Beef Cuts
            </h2>
            <p className="font-body text-[#6B4423]">
              Premium beef cuts for every occasion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {beefProducts.map((product, index) => (
              <ProductCard key={index} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Pork Products Section */}
      <section className="py-20 bg-[#F5F1E8]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-4">
              Pork Cuts
            </h2>
            <p className="font-body text-[#6B4423]">
              Fresh pork selections for delicious meals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {porkProducts.map((product, index) => (
              <ProductCard key={index} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Products Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-4">
              Specialty Products
            </h2>
            <p className="font-body text-[#6B4423]">
              Unique offerings and premium add-ons
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {specialtyProducts.map((product, index) => (
              <ProductCard key={index} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* How to Order Section */}
      <section className="py-20 bg-[#F5F1E8]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-6">
              Ready to Order?
            </h2>
            <p className="font-body text-lg text-[#6B4423] mb-8 leading-relaxed">
              Contact us by phone or email to place your order. We'll arrange pickup 
              at the farm or delivery to your location. Payment accepted at pickup or delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="inline-block">
                <Button size="lg" className="font-body text-lg font-semibold tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A] px-8">
                  Contact Us to Order
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
