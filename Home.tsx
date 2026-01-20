import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Beef, Heart, MapPin, Award, ShoppingCart, Phone } from "lucide-react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section - Full bleed with overlay */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with parallax effect */}
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/hero-farm-sunset.png')",
            }}
          />
          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#3A2F2F]/80 via-[#3A2F2F]/50 to-transparent" />
        </motion.div>

        {/* Hero content */}
        <div className="container relative z-10 text-white">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="font-accent text-[#D4A574] text-sm md:text-base tracking-widest uppercase mb-4 block">
                Family Owned Since 1985
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none mb-6">
                Premium Grass-Fed Beef
              </h1>
              <p className="font-body text-lg md:text-xl text-[#F5F1E8] mb-8 leading-relaxed max-w-2xl">
                From our pastures in Manassas and Nokesville to your table. 
                Locally raised, humanely treated, and sustainably farmed for exceptional quality and flavor.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contact" className="inline-block">
                  <Button
                    size="lg"
                    className="font-display text-lg tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A] text-white px-8 py-6"
                  >
                    <ShoppingCart className="mr-2" size={20} />
                    Contact to Order
                  </Button>
                </a>
                <a href="/about" className="inline-block">
                  <Button
                    size="lg"
                    variant="outline"
                    className="font-display text-lg tracking-wider border-2 border-white text-white hover:bg-white hover:text-[#3A2F2F] px-8 py-6"
                  >
                    Our Story
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us Section - Diagonal cut */}
      <section className="diagonal-cut-top bg-[#F5F1E8] py-20 relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-2 block">
              The Viar Difference
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[#3A2F2F] mb-4">
              Why Choose Our Beef
            </h2>
            <p className="font-body text-lg text-[#6B4423] max-w-2xl mx-auto">
              We're committed to raising healthy cattle with care and respect, 
              producing beef that's better for you and the environment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Grass-Fed",
                description: "100% grass-fed and finished on our Virginia pastures for superior nutrition and flavor.",
                delay: 0.1,
              },
              {
                icon: Award,
                title: "Premium Quality",
                description: "Hand-selected cuts meeting the highest standards of marbling and tenderness.",
                delay: 0.2,
              },
              {
                icon: MapPin,
                title: "Locally Raised",
                description: "Born and raised right here in Manassas and Nokesville, supporting local agriculture.",
                delay: 0.3,
              },
              {
                icon: Beef,
                title: "Humanely Treated",
                description: "Our cattle roam freely on open pastures, living naturally and stress-free.",
                delay: 0.4,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: feature.delay }}
              >
                <Card className="h-full border-2 border-[#D4C4A8] hover:border-[#8B3A3A] transition-all duration-300 hover:shadow-lg bg-white">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-[#8B3A3A] rounded-sm flex items-center justify-center mx-auto mb-4">
                      <feature.icon size={32} className="text-[#F5F1E8]" />
                    </div>
                    <h3 className="font-display text-2xl text-[#3A2F2F] mb-3">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm text-[#6B4423] leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section - Asymmetric layout */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Background texture */}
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
              Premium Selection
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[#3A2F2F] mb-4">
              Beef & Pork
            </h2>
          </motion.div>

          {/* Asymmetric grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Large featured card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:row-span-2"
            >
              <Card className="h-full overflow-hidden border-2 border-[#D4C4A8] hover:border-[#8B3A3A] transition-all duration-300 group">
                <div className="relative h-80 lg:h-full overflow-hidden">
                  <img
                    src="/images/beef-quality-hero.png"
                    alt="Premium beef cuts"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A2F2F]/95 via-[#3A2F2F]/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <span className="font-accent text-[#D4A574] text-sm tracking-widest uppercase mb-2 block">
                      Featured
                    </span>
                    <h3 className="font-display text-4xl mb-3">
                      Premium Cuts
                    </h3>
                    <p className="font-body text-sm text-[#F5F1E8] mb-4 leading-relaxed">
                      Hand-selected ribeyes, sirloins, and tenderloins with exceptional marbling.
                    </p>
                    <Button className="font-display tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A]">
                      View Selection
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Smaller cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Card className="overflow-hidden border-2 border-[#D4C4A8] hover:border-[#8B3A3A] transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/images/iy7mebxNNouh.jpg"
                    alt="Ground beef"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A2F2F]/95 via-[#3A2F2F]/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="font-display text-3xl mb-2 text-white font-bold">
                      Ground Beef
                    </h3>
                    <p className="font-body text-sm text-white mb-3 font-semibold">
                      Perfect for burgers, tacos, and everyday meals.
                    </p>
                    <Button size="sm" variant="outline" className="font-display tracking-wider border-white text-white hover:bg-white hover:text-[#3A2F2F]">
                      Learn More
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="overflow-hidden border-2 border-[#D4C4A8] hover:border-[#8B3A3A] transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/images/5yQcV7sE9eLU.jpg"
                    alt="Bulk orders"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A2F2F]/95 via-[#3A2F2F]/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="font-display text-3xl mb-2 text-white font-bold">
                      Bulk Orders
                    </h3>
                    <p className="font-body text-sm text-white mb-3 font-semibold">
                      Quarter, half, or whole cow packages available.
                    </p>
                    <Button size="sm" variant="outline" className="font-display tracking-wider border-white text-white hover:bg-white hover:text-[#3A2F2F]">
                      Learn More
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="text-center">
            <a href="/products" className="inline-block">
              <Button size="lg" className="font-display text-lg tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A] px-8">
                View All Beef & Pork
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Heritage Section - Full width image with text overlay */}
      <section className="diagonal-cut-top diagonal-cut-bottom relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/farm-family-heritage.png')",
          }}
        />
        <div className="absolute inset-0 bg-[#3A2F2F]/70" />

        <div className="container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="font-accent text-[#D4A574] text-sm tracking-widest uppercase mb-4 block">
              Our Heritage
            </span>
            <h2 className="font-display text-5xl md:text-6xl mb-6">
              Three Generations of Farming Excellence
            </h2>
            <p className="font-body text-lg text-[#F5F1E8] leading-relaxed mb-8">
              Since 1985, the Viar family has been dedicated to sustainable farming practices 
              and raising the finest grass-fed beef in Virginia. Our commitment to quality, 
              animal welfare, and environmental stewardship has been passed down through 
              three generations.
            </p>
            <a href="/about" className="inline-block">
              <Button size="lg" className="font-display text-lg tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A] px-8">
                Read Our Story
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* How to Buy Section */}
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
              Easy Ordering
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[#3A2F2F] mb-4">
              How to Buy Our Beef
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Choose Your Cuts",
                description: "Browse our selection of premium beef products and select your favorites.",
              },
              {
                step: "02",
                title: "Place Your Order",
                description: "Contact us by phone or email to place your order and arrange pickup or delivery.",
              },
              {
                step: "03",
                title: "Enjoy Fresh Beef",
                description: "Pick up your order at the farm or have it delivered fresh to your door.",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-7xl text-[#8B3A3A] opacity-20 mb-4">
                  {step.step}
                </div>
                <h3 className="font-display text-2xl text-[#3A2F2F] mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-[#6B4423] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button size="lg" className="font-display text-lg tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A] px-8">
              <Phone className="mr-2" size={20} />
              Contact Us to Order
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-2 block">
              Visit Us
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[#3A2F2F] mb-4">
              Find Us in Virginia
            </h2>
            <p className="font-body text-lg text-[#6B4423] max-w-2xl mx-auto">
              Located in the heart of Manassas and Nokesville, Virginia. 
              Visit our farm by appointment to see where your beef is raised.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 rounded-lg overflow-hidden border-4 border-[#D4C4A8]"
          >
            <img
              src="/images/pasture-landscape.png"
              alt="Viar Farms location"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/95 p-8 rounded-lg shadow-xl text-center max-w-md">
                <MapPin size={48} className="text-[#8B3A3A] mx-auto mb-4" />
                <h3 className="font-display text-3xl text-[#3A2F2F] mb-2">
                  Viar Farms LLC
                </h3>
                <p className="font-body text-[#6B4423] mb-4">
                  Manassas & Nokesville<br />
                  Virginia
                </p>
                <a href="/contact" className="inline-block">
                  <Button className="font-display tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A]">
                    Get Directions
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
