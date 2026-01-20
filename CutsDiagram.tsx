import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function CutsDiagram() {
  const beefCuts = [
    {
      name: "Chuck",
      description: "The shoulder and neck area. Perfect for roasts, stews, and ground beef. Chuck has good marbling and develops rich flavors when slow-cooked.",
      products: ["Chuck Roast", "Ground Beef", "Stew Meat", "Chuck Eye"],
      cookingMethod: "Braising, Slow Cooking, Grinding",
      price: "$13.00 - $14.90/lb",
    },
    {
      name: "Brisket",
      description: "The chest area. A tough cut that becomes incredibly tender when slow-cooked low and slow. Perfect for smoking and braising.",
      products: ["Beef Brisket"],
      cookingMethod: "Smoking, Braising, Slow Cooking",
      price: "$14.86/lb",
    },
    {
      name: "Rib",
      description: "Premium cuts from the rib section. Includes ribeye steaks and prime rib roasts. Known for excellent marbling and rich, beefy flavor.",
      products: ["Delmonico/Ribeye", "Short Ribs", "Cowboy Rib/Tomahawk"],
      cookingMethod: "Grilling, Roasting, Pan-searing",
      price: "$9.50 - $30.00/lb",
    },
    {
      name: "Loin",
      description: "The most tender section of the beef. Includes premium steaks like New York Strip and Filet Mignon. Lower in fat but incredibly tender.",
      products: ["New York Strip", "Filet Mignon"],
      cookingMethod: "Grilling, Pan-searing, Broiling",
      price: "$24.25 - $29.30/lb",
    },
    {
      name: "Sirloin",
      description: "Located between the loin and round. Good balance of tenderness and flavor. Versatile cuts for grilling or roasting.",
      products: ["Sirloin Steak", "Denver Steak", "Flat Iron Steak"],
      cookingMethod: "Grilling, Roasting, Pan-searing",
      price: "$14.50 - $18.25/lb",
    },
    {
      name: "Round",
      description: "The hind leg area. Leaner cuts that are best for roasting or slicing thin. Includes round steaks and roasts.",
      products: ["Top Round", "Bottom Round", "London Broil"],
      cookingMethod: "Roasting, Braising, Slicing",
      price: "$12.00 - $15.00/lb",
    },
    {
      name: "Flank",
      description: "Lean, flavorful cuts from the abdominal muscles. Best sliced thin against the grain. Great for fajitas and stir-fries.",
      products: ["Flank Steak", "Skirt Steak", "Hanger Steak"],
      cookingMethod: "Grilling, Pan-searing, Slicing",
      price: "$16.50 - $20.00/lb",
    },
    {
      name: "Offal & Specialty",
      description: "Nutrient-dense organ meats and specialty cuts. Liver is rich in iron, tongue is tender and flavorful, and bones make excellent broth.",
      products: ["Liver", "Tongue", "Ox Tail", "Bones"],
      cookingMethod: "Sautéing, Braising, Simmering",
      price: "$3.50 - $13.00/lb",
    },
  ];

  const porkCuts = [
    {
      name: "Shoulder",
      description: "The front leg and shoulder area. Marbled with fat, making it perfect for slow-cooking. Great for pulled pork, roasts, and ground pork.",
      products: ["Pork Shoulder Roast", "Pork Butt Roast"],
      cookingMethod: "Roasting, Smoking, Braising",
      price: "$8.50/lb",
    },
    {
      name: "Loin",
      description: "The back area. Leaner and more tender than shoulder. Includes pork chops and roasts. Best cooked quickly to avoid drying out.",
      products: ["Pork Chops", "Pork Loin Roast"],
      cookingMethod: "Grilling, Pan-searing, Roasting",
      price: "$12.00/lb",
    },
    {
      name: "Ribs",
      description: "Flavorful cuts with meat between the bones. Slow-cooked ribs become tender and succulent. Perfect for smoking and grilling.",
      products: ["Pork Ribs"],
      cookingMethod: "Smoking, Grilling, Braising",
      price: "$9.00/lb",
    },
    {
      name: "Belly & Bacon",
      description: "The underside of the pork. Bacon comes from the belly and is cured and smoked. Rich, flavorful, and versatile.",
      products: ["Bacon", "Pork Belly"],
      cookingMethod: "Frying, Grilling, Baking",
      price: "$16.00/lb",
    },
    {
      name: "Ham (Hind Leg)",
      description: "The hind leg. Can be cured and smoked for traditional ham, or used fresh for roasting. Versatile and flavorful.",
      products: ["Ham", "Pork Leg Roast"],
      cookingMethod: "Roasting, Smoking, Braising",
      price: "$8.50 - $12.00/lb",
    },
    {
      name: "Sausage",
      description: "Ground pork seasoned and formed into links or loose form. Versatile for breakfast, cooking, or grilling. Flavorful and convenient.",
      products: ["Sausage - Link", "Sausage - Loose", "Hotdogs"],
      cookingMethod: "Grilling, Pan-frying, Baking",
      price: "$9.75 - $11.75/lb",
    },
  ];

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
              Learn About Cuts
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-[#3A2F2F] mb-6">
              Beef & Pork Cuts Guide
            </h1>
            <p className="font-body text-lg text-[#3A2F2F] leading-relaxed font-semibold">
              Explore our visual guide to understand the different cuts available from our farm. 
              Each cut has unique characteristics and cooking methods to bring out its best flavors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Beef Cuts Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-12 text-center">
              Beef Cuts
            </h2>

            {/* Beef Diagram */}
            <div className="mb-16">
              <Card className="border-4 border-[#D4C4A8] p-6 bg-[#F5F1E8]">
                <div className="bg-white p-8 rounded-lg">
                  <img 
                    src="/images/beef-cuts-diagram.png" 
                    alt="Beef cuts diagram showing different sections of a cow" 
                    className="w-full h-auto"
                  />
                </div>
              </Card>
            </div>

            {/* Beef Cuts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {beefCuts.map((cut, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card className="border-2 border-[#D4C4A8] h-full">
                    <CardContent className="p-6 bg-white">
                      <h3 className="font-body text-2xl font-bold text-[#8B3A3A] mb-3">
                        {cut.name}
                      </h3>
                      <p className="font-body text-sm text-[#3A2F2F] leading-relaxed mb-4 font-semibold">
                        {cut.description}
                      </p>
                      
                      <div className="space-y-3">
                        <div>
                          <p className="font-body font-bold text-[#8B3A3A] text-xs mb-2">
                            PRODUCTS
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {cut.products.map((product, pidx) => (
                              <span
                                key={pidx}
                                className="bg-[#8B3A3A] text-white px-3 py-1 rounded-full text-xs font-body font-semibold"
                              >
                                {product}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="font-body font-bold text-[#8B3A3A] text-xs mb-1">
                            COOKING METHODS
                          </p>
                          <p className="font-body text-sm text-[#3A2F2F] font-semibold">
                            {cut.cookingMethod}
                          </p>
                        </div>

                        <div className="bg-[#F5F1E8] border-l-4 border-[#8B3A3A] p-3 rounded">
                          <p className="font-body font-bold text-[#8B3A3A] text-xs mb-1">
                            PRICE RANGE
                          </p>
                          <p className="font-body text-[#3A2F2F] font-semibold text-sm">
                            {cut.price}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pork Cuts Section */}
      <section className="py-20 bg-[#F5F1E8]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-12 text-center">
              Pork Cuts
            </h2>

            {/* Pork Diagram */}
            <div className="mb-16">
              <Card className="border-4 border-[#D4C4A8] p-6 bg-white">
                <div className="bg-white p-8 rounded-lg">
                  <img 
                    src="/images/pork-cuts-diagram.png" 
                    alt="Pork cuts diagram showing different sections of a pig" 
                    className="w-full h-auto"
                  />
                </div>
              </Card>
            </div>

            {/* Pork Cuts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {porkCuts.map((cut, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card className="border-2 border-[#D4C4A8] h-full">
                    <CardContent className="p-6 bg-white">
                      <h3 className="font-body text-2xl font-bold text-[#8B3A3A] mb-3">
                        {cut.name}
                      </h3>
                      <p className="font-body text-sm text-[#3A2F2F] leading-relaxed mb-4 font-semibold">
                        {cut.description}
                      </p>
                      
                      <div className="space-y-3">
                        <div>
                          <p className="font-body font-bold text-[#8B3A3A] text-xs mb-2">
                            PRODUCTS
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {cut.products.map((product, pidx) => (
                              <span
                                key={pidx}
                                className="bg-[#8B3A3A] text-white px-3 py-1 rounded-full text-xs font-body font-semibold"
                              >
                                {product}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="font-body font-bold text-[#8B3A3A] text-xs mb-1">
                            COOKING METHODS
                          </p>
                          <p className="font-body text-sm text-[#3A2F2F] font-semibold">
                            {cut.cookingMethod}
                          </p>
                        </div>

                        <div className="bg-white border-l-4 border-[#8B3A3A] p-3 rounded">
                          <p className="font-body font-bold text-[#8B3A3A] text-xs mb-1">
                            PRICE RANGE
                          </p>
                          <p className="font-body text-[#3A2F2F] font-semibold text-sm">
                            {cut.price}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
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
              Now that you understand our cuts, contact us to place your order. 
              We're happy to answer any questions about preparation and cooking methods.
            </p>
            <a href="/contact" className="inline-block">
              <Button size="lg" className="font-display text-lg tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A] px-8">
                Contact Us to Order
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
