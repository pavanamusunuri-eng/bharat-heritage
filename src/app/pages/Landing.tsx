import { Link } from "react-router";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ArrowRight, MapPin, Users, BookOpen, Star, Quote } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const featuredMonuments = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1671375159307-960b2e7fabc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYWolMjBNYWhhbCUyMEluZGlhJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcyMDAyOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    era: "Mughal",
  },
  {
    id: 2,
    name: "Hawa Mahal",
    location: "Jaipur, Rajasthan",
    image: "https://images.unsplash.com/photo-1691477562873-b0769bd80c7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIYXdhJTIwTWFoYWwlMjBKYWlwdXIlMjBwYWxhY2V8ZW58MXx8fHwxNzcxOTk2MjkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    era: "Rajput",
  },
  {
    id: 3,
    name: "Golden Temple",
    location: "Amritsar, Punjab",
    image: "https://images.unsplash.com/photo-1623059508779-2542c6e83753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHb2xkZW4lMjBUZW1wbGUlMjBBbXJpdHNhcnxlbnwxfHx8fDE3NzE5MzUwMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    era: "Sikh",
  },
  {
    id: 4,
    name: "Qutub Minar",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1686294137296-9f8a37300dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxRdXR1YiUyME1pbmFyJTIwRGVsaGklMjB0b3dlcnxlbnwxfHx8fDE3NzE5OTYyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    era: "Medieval",
  },
  {
    id: 5,
    name: "Red Fort",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1685790582503-1b2762d95407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSZWQlMjBGb3J0JTIwRGVsaGklMjBoZXJpdGFnZXxlbnwxfHx8fDE3NzIwMDI5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    era: "Mughal",
  },
  {
    id: 6,
    name: "Mysore Palace",
    location: "Mysore, Karnataka",
    image: "https://images.unsplash.com/photo-1637075735042-727375ffcb6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNeXNvcmUlMjBQYWxhY2UlMjBLYXJuYXRha2F8ZW58MXx8fHwxNzcxOTQ1MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    era: "Colonial",
  },
];

const culturalHighlights = [
  {
    icon: BookOpen,
    title: "Rich History",
    description: "Explore 5000+ years of Indian civilization and cultural heritage",
  },
  {
    icon: MapPin,
    title: "1000+ Monuments",
    description: "Discover architectural marvels from every corner of India",
  },
  {
    icon: Users,
    title: "Expert Guides",
    description: "Learn from certified historians and cultural experts",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "History Teacher",
    content: "Bharat Heritage has transformed how I teach Indian history. The virtual tours are incredibly detailed!",
    rating: 5,
  },
  {
    name: "Raj Patel",
    role: "Cultural Enthusiast",
    content: "As someone passionate about Indian culture, this platform is a treasure trove of information.",
    rating: 5,
  },
  {
    name: "Anita Kumar",
    role: "Student",
    content: "The interactive learning experience makes understanding our heritage so much more engaging.",
    rating: 5,
  },
];

export function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1657648225277-e14ffa0440ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYSUyMEdhdGUlMjBOZXclMjBEZWxoaXxlbnwxfHx8fDE3NzIwMDI5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="India Gate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Explore the Soul of India
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Immerse yourself in the rich tapestry of Indian culture, historical sites, and magnificent monuments
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/explore">
                <Button size="lg" className="bg-[#FF9933] hover:bg-[#e68a2e] text-white gap-2">
                  Explore Now
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/virtual-tour/1">
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-gray-900">
                  Start Virtual Tour
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative Pattern */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1596568888387-eaa5dea7b8c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBtYW5kYWxhJTIwcGF0dGVybiUyMGFydHxlbnwxfHx8fDE3NzIwMDI5MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
            backgroundSize: '100px',
            opacity: 0.1,
          }}
        />
      </section>

      {/* Cultural Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#FF9933] to-[#800000] bg-clip-text text-transparent">
              Cultural Highlights
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover what makes Bharat Heritage your ultimate guide to Indian culture
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {culturalHighlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow border-gray-200">
                  <CardContent className="pt-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#FF9933] to-[#FFD700] flex items-center justify-center">
                      <highlight.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                    <p className="text-gray-600">{highlight.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Monuments */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Featured Monuments</h2>
            <p className="text-gray-600">Explore India's most iconic heritage sites</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredMonuments.map((monument, index) => (
              <motion.div
                key={monument.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={monument.image}
                      alt={monument.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-[#FF9933] text-white px-3 py-1 rounded-full text-sm">
                      {monument.era}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{monument.name}</h3>
                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{monument.location}</span>
                    </div>
                    <Link to={`/monument/${monument.id}`}>
                      <Button className="w-full bg-[#FF9933] hover:bg-[#e68a2e]">
                        View Details
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/explore">
              <Button size="lg" variant="outline" className="gap-2">
                View All Monuments
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-r from-[#FF9933]/10 via-white to-[#138808]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">What Our Community Says</h2>
            <p className="text-gray-600">Join thousands of heritage enthusiasts</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <Quote className="w-8 h-8 text-[#FF9933] mb-4" />
                    <p className="text-gray-700 mb-4">{testimonial.content}</p>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                      ))}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF9933] to-[#800000] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Begin Your Heritage Journey Today
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Join our community and explore the magnificent history of India
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-white text-[#FF9933] hover:bg-gray-100">
                  Create Free Account
                </Button>
              </Link>
              <Link to="/explore">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Browse Collection
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
