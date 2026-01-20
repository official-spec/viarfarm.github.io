import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you soon.");
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 500);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["Manassas & Nokesville", "Virginia"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["703-895-5092", "Call or text anytime"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["ViarFarmsLLC@gmail.com", "We respond within 24 hours"],
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 8am - 6pm", "Sat: 9am - 4pm", "Sun: Closed"],
    },
  ];

  const faqs = [
    {
      question: "Where is your Farm? Can we visit?",
      answer: "We have 2 farm locations: Manassas, and Nokesville, VA; Unfortunately, insurance stipulations prohibit public tours or access.",
    },
    {
      question: "Is your beef USDA Inspected & Certified?",
      answer: "YES.",
    },
    {
      question: "Do you use mRNA vaccines or growth hormones?",
      answer: "NO; our cattle live on grass pastures and receive only treatments such as dewormers as medically necessary.",
    },
    {
      question: "Do you practice AI (Artificial Insemination) or estrus induction?",
      answer: "NO. We have our own bulls and allow our herd to multiply naturally.",
    },
    {
      question: "How long do you hang/dry age your beef?",
      answer: "3 weeks.",
    },
    {
      question: "How much beef can I expect from a whole cow?",
      answer: "Approximately 600lbs.",
    },
    {
      question: "If I get a whole cow; can I get custom cuts?",
      answer: "YES.",
    },
    {
      question: "How long after my whole/half cow order will I receive my beef?",
      answer: "Typical lead times vary between 4-8 weeks.",
    },
    {
      question: "Do you corn finish your beef?",
      answer: "No; their diet is grass with no herbicides.",
    },
    {
      question: "What percentage of fat is in your ground beef?",
      answer: "20% fat.",
    },
    {
      question: "Can we get organs and entrails?",
      answer: "While we provide organs such as heart, liver, tongue, & tail, we do not provide entrails.",
    },
    {
      question: "Do you provide HALAL beef?",
      answer: "No.",
    },
    {
      question: "How do I buy and order?",
      answer: "Farmer's Markets, via email at ViarFarmsLLC@gmail.com, or call at 703-895-5092 or follow us on Facebook and Instagram.",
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
              Get in Touch
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-[#3A2F2F] mb-6">
              Contact Us
            </h1>
            <p className="font-body text-lg text-[#6B4423] leading-relaxed">
              Have questions about our beef and pork or want to place an order? 
              We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 border-[#D4C4A8] hover:border-[#8B3A3A] transition-all duration-300 bg-white">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-[#8B3A3A] rounded-sm flex items-center justify-center mx-auto mb-4">
                      <info.icon size={28} className="text-[#F5F1E8]" />
                    </div>
                    <h3 className="font-display text-xl text-[#3A2F2F] mb-3">
                      {info.title}
                    </h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="font-body text-sm text-[#3A2F2F] font-semibold">
                        {detail}
                      </p>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="border-2 border-[#D4C4A8]">
                <CardContent className="p-8">
                  <h2 className="font-display text-3xl text-[#3A2F2F] mb-6">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-display text-[#3A2F2F]">
                        Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        required
                        className="border-[#D4C4A8] focus:border-[#8B3A3A]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-display text-[#3A2F2F]">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        className="border-[#D4C4A8] focus:border-[#8B3A3A]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-display text-[#3A2F2F]">
                        Phone (Optional)
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        className="border-[#D4C4A8] focus:border-[#8B3A3A]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="font-display text-[#3A2F2F]">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        placeholder="What's this about?"
                        required
                        className="border-[#D4C4A8] focus:border-[#8B3A3A]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message" className="font-display text-[#3A2F2F]">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us what you need..."
                        rows={6}
                        required
                        className="border-[#D4C4A8] focus:border-[#8B3A3A] resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      size="lg"
                      className="w-full font-display text-lg tracking-wider bg-[#8B3A3A] hover:bg-[#6B2A2A]"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <Card className="border-2 border-[#D4C4A8] overflow-hidden">
                <div className="relative h-96">
                  <img
                    src="/images/pasture-landscape.png"
                    alt="Farm location"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#3A2F2F]/40">
                    <div className="bg-white p-6 rounded-lg text-center">
                      <MapPin size={40} className="text-[#8B3A3A] mx-auto mb-2" />
                      <h3 className="font-display text-2xl text-[#3A2F2F] mb-1">
                        Visit Our Farm
                      </h3>
                      <p className="font-body text-sm text-[#6B4423]">
                        Manassas & Nokesville, VA
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="border-2 border-[#D4C4A8] bg-[#F5F1E8]">
                <CardContent className="p-8">
                  <h3 className="font-display text-2xl text-[#3A2F2F] mb-4">
                    Bulk & Custom Orders
                  </h3>
                  <div className="space-y-3 font-body text-sm text-[#6B4423]">
                    <p className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-[#8B3A3A] flex-shrink-0 mt-0.5" />
                      <span>Customers may order whole, or half-sides of beef and pork product.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-[#8B3A3A] flex-shrink-0 mt-0.5" />
                      <span>Custom cuts available upon request.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-[#8B3A3A] flex-shrink-0 mt-0.5" />
                      <span>Delivery available for larger orders.</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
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
              Questions?
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#3A2F2F] mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card className="border-2 border-[#D4C4A8] h-full">
                  <CardContent className="p-6 bg-white">
                    <h3 className="font-body font-bold text-[#8B3A3A] mb-3 text-sm leading-snug">
                      {faq.question}
                    </h3>
                    <p className="font-body text-sm text-[#6B4423] leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
