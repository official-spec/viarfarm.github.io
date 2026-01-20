import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Heart, Leaf, Users, Award } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Animal Welfare",
      description: "Our cattle roam freely on open pastures, living naturally without stress. We believe happy, healthy animals produce better beef.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "We practice rotational grazing and regenerative agriculture to improve soil health and protect our land for future generations.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Supporting local families with nutritious, locally-raised beef while contributing to Virginia's agricultural economy.",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Every cut meets our family's high standards. We only sell beef we'd proudly serve at our own table.",
    },
  ];

  const timeline = [
    {
      year: "1947",
      title: "The Beginning",
      description: "The Viar family established Viar Farms in Manassas, Virginia, with a commitment to quality farming and raising exceptional livestock.",
    },
    {
      year: "1992",
      title: "Expansion",
      description: "Added 100 acres in Nokesville and transitioned to 100% grass-fed beef production.",
    },
    {
      year: "2005",
      title: "Second Generation",
      description: "The next generation joined the farm, bringing new ideas while honoring traditional practices.",
    },
    {
      year: "2020",
      title: "Direct to Consumer",
      description: "Began selling directly to families, building relationships with customers who value quality and transparency.",
    },
    {
      year: "Today",
      title: "Three Generations",
      description: "Now a three-generation operation, continuing our commitment to excellence and sustainable farming.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/6aR4OI4Au12e.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-[#3A2F2F]/60" />

        <div className="container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="font-accent text-[#D4A574] text-sm tracking-widest uppercase mb-4 block">
              Our Story
            </span>
            <h1 className="font-display text-5xl md:text-7xl mb-6">
              Family. Tradition. Quality.
            </h1>
            <p className="font-body text-lg text-[#F5F1E8] leading-relaxed">
              For nearly four decades, the Viar family has been raising premium grass-fed beef 
              in the heart of Virginia, honoring the land and the animals in our care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-[#F5F1E8]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-4 block">
                Since 1985
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-[#3A2F2F] mb-6">
                Rooted in Virginia Soil
              </h2>
              <div className="space-y-4 font-body text-[#3A2F2F] leading-relaxed font-semibold">
                <p>
                  Founded by Lewis Viar (our PawPaw) in the late 1940s, our family farm in Manassas has grown into a 5-generation family enterprise committed to bringing our community quality beef. Today, the Viar Family raises over 40 head of cattle on over 65 acres in Prince William County. We are proud to bring our community gently raised, high-quality grass-fed beef and pork products.
                </p>
                <p>
                  Our Beef is dry aged and trimmed to artisan quality, then vacuum sealed and deep frozen. Each item is individually weighed and measured to national standards. We typically cut our steaks to 1-1/2" thick. We believe that great beef starts with healthy, happy cattle. Our herd grazes on lush Virginia pastures year-round, eating the diet nature intended. No feedlots, no shortcuts—just honest farming practices passed down through five generations.
                </p>
                <p>
                  Today, we're proud to continue our family's legacy, providing our community with beef and pork that's not only delicious but also raised with integrity and care. When you buy from Viar Farms, you're supporting sustainable agriculture and getting to know the people who raise your food.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-[500px] rounded-lg overflow-hidden border-4 border-[#D4C4A8]">
                <img
                  src="/images/KPqOYRbTXBQ3.jpg"
                  alt="Viar Farms cattle"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#8B3A3A] text-white p-8 rounded-lg shadow-xl max-w-xs">
                <div className="font-display text-5xl mb-2">75+</div>
                <div className="font-body text-sm">Years of farming excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[url('/images/barn-rustic-texture.png')] bg-repeat opacity-10" />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-2 block">
              Our Journey
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#3A2F2F] mb-4">
              Four Decades of Growth
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-8 pb-12 border-l-2 border-[#D4C4A8] last:border-l-0 last:pb-0"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 bg-[#8B3A3A] rounded-full border-4 border-[#F5F1E8]" />
                <div className="font-display text-3xl text-[#8B3A3A] mb-2">
                  {item.year}
                </div>
                <h3 className="font-display text-2xl text-[#3A2F2F] mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-[#6B4423] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#F5F1E8]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-2 block">
              What We Stand For
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#3A2F2F] mb-4">
              Our Core Values
            </h2>
            <p className="font-body text-[#6B4423] max-w-2xl mx-auto">
              These principles guide everything we do, from how we care for our cattle 
              to how we serve our community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 border-[#D4C4A8] hover:border-[#8B3A3A] transition-all duration-300 bg-white">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-[#8B3A3A] rounded-sm flex items-center justify-center mb-4">
                      <value.icon size={32} className="text-[#F5F1E8]" />
                    </div>
                    <h3 className="font-display text-2xl text-[#3A2F2F] mb-3">
                      {value.title}
                    </h3>
                    <p className="font-body text-[#6B4423] leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Farm Images Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl text-[#3A2F2F] mb-4">
              Life on the Farm
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "/images/WPSL8vslxmdY.webp",
              "/images/pasture-landscape.png",
              "/images/KPqOYRbTXBQ3.jpg",
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-lg overflow-hidden border-4 border-[#D4C4A8] h-64"
              >
                <img
                  src={image}
                  alt="Farm life"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
