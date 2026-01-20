import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Leaf, Heart, Droplet, Zap, CheckCircle } from "lucide-react";

export default function Animals() {
  const practices = [
    {
      icon: Leaf,
      title: "100% Grass-Fed",
      description: "Our cattle enjoy a diet of 100% native Virginia grass. No grain, no corn, no questionable feeds—just pure pasture.",
    },
    {
      icon: Heart,
      title: "Gentle Handling",
      description: "No harsh means of communication. Our cattle are treated with respect and kindness. Force is never necessary.",
    },
    {
      icon: Droplet,
      title: "Pure Pastures",
      description: "Nothing ever goes onto our farm fields other than hooves, rain, minerals, and grass seeds. NO pesticides, NO Roundup weed killer.",
    },
    {
      icon: Zap,
      title: "Natural Breeding",
      description: "We have our own bulls and allow our herd to multiply naturally. No artificial insemination or estrus induction.",
    },
  ];

  const certifications = [
    "No Hormones",
    "No Unnecessary Antibiotics",
    "No Pesticides",
    "No Roundup",
    "No GMOs",
    "USDA Inspected & Certified",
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
              Our Herd
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-[#3A2F2F] mb-6">
              About Our Animals
            </h1>
            <p className="font-body text-lg text-[#6B4423] leading-relaxed">
              Meet the heart of Viar Farms—our herd of Black Angus and Hereford cattle 
              raised with care on over 65 acres of pristine Virginia pasture.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Herd Overview */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="/images/pasture-landscape.png"
                alt="Viar Farms cattle grazing"
                className="rounded-lg border-4 border-[#D4C4A8] w-full h-96 object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-4 block">
                Our Herd
              </span>
              <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-6">
                Black Angus & Hereford Cattle
              </h2>
              <div className="space-y-4 font-body text-[#6B4423] leading-relaxed">
                <p>
                  Viar Farms currently owns and operates over 65 acres of land where our herd of Black Angus and Hereford cattle are free to roam. Our cattle live naturally on open pastures, grazing on 100% native Virginia grass year-round.
                </p>
                <p>
                  Expanding while keeping the original Viar Farms spirit alive, we maintain our commitment to regenerative farming and sustainable practices. Every decision we make prioritizes the health and welfare of our animals and the land they graze on.
                </p>
                <p>
                  Our herd is the result of careful, natural breeding using our own bulls. We believe in allowing nature to take its course, without artificial intervention or questionable practices.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Farming Practices */}
      <section className="py-20 bg-[#F5F1E8]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-4 block">
              Our Commitment
            </span>
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-4">
              Regenerative Farming Practices
            </h2>
            <p className="font-body text-lg text-[#6B4423] max-w-2xl mx-auto">
              We're committed to raising cattle the right way—naturally, sustainably, and with respect for the land and animals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {practices.map((practice, index) => (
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
                      <practice.icon size={32} className="text-[#F5F1E8]" />
                    </div>
                    <h3 className="font-body text-2xl font-bold text-[#3A2F2F] mb-3">
                      {practice.title}
                    </h3>
                    <p className="font-body text-[#6B4423] leading-relaxed">
                      {practice.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pure Pastures Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-4 block text-center">
              Our Pastures
            </span>
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-8 text-center">
              Keeping Our Fields Pure
            </h2>
            <div className="space-y-6 font-body text-[#6B4423] leading-relaxed">
              <p className="text-lg">
                We take pride in maintaining the purity of our pastures. On our farm fields, nothing ever goes on the ground other than:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Hooves", "Rain", "Minerals", "Grass Seeds"].map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#F5F1E8] p-4 rounded-lg text-center border-2 border-[#D4C4A8]"
                  >
                    <p className="font-body font-semibold text-[#3A2F2F]">{item}</p>
                  </div>
                ))}
              </div>
              <div className="bg-[#8B3A3A]/10 border-l-4 border-[#8B3A3A] p-6 rounded">
                <p className="font-body font-bold text-[#8B3A3A] mb-2">What We DO NOT Use:</p>
                <p className="text-[#6B4423]">
                  NO Pesticides • NO Roundup Weed Killer • NO Harmful Chemicals
                </p>
              </div>
              <p>
                This commitment to pure, chemical-free pastures ensures our cattle graze on the healthiest, most natural grass possible. Our regenerative farming practices improve soil health and protect our land for future generations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animal Welfare */}
      <section className="py-20 bg-[#F5F1E8]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-4 block text-center">
              Animal Care
            </span>
            <h2 className="font-body text-4xl md:text-5xl font-bold text-[#3A2F2F] mb-8 text-center">
              Gentle Handling & Natural Living
            </h2>
            <div className="space-y-6 font-body text-[#6B4423] leading-relaxed">
              <p className="text-lg">
                Our cattle are treated with respect and kindness every single day. We believe that how we handle our animals directly impacts the quality of the beef they produce.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-[#D4C4A8] bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <CheckCircle size={24} className="text-[#8B3A3A] flex-shrink-0 mt-1" />
                      <h3 className="font-body font-bold text-[#3A2F2F] text-lg">No Harsh Treatment</h3>
                    </div>
                    <p className="text-sm">
                      No harsh means of communication are ever used. Our cattle respond to calm, respectful guidance.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-2 border-[#D4C4A8] bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <CheckCircle size={24} className="text-[#8B3A3A] flex-shrink-0 mt-1" />
                      <h3 className="font-body font-bold text-[#3A2F2F] text-lg">No Force Necessary</h3>
                    </div>
                    <p className="text-sm">
                      Force is never necessary to guide our cattle. They trust us and respond willingly.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="font-accent text-[#8B3A3A] text-sm tracking-widest uppercase mb-2 block">
              Our Standards
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#3A2F2F] mb-4">
              What We Guarantee
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="flex items-center gap-3 p-4 bg-[#F5F1E8] rounded-lg border-2 border-[#D4C4A8]"
                >
                  <CheckCircle size={24} className="text-[#8B3A3A] flex-shrink-0" />
                  <span className="font-body font-semibold text-[#3A2F2F]">{cert}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
