import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Search, MapPin, Filter, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";

const monuments = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    state: "Uttar Pradesh",
    era: "Mughal",
    category: "Monument",
    image: "https://images.unsplash.com/photo-1671375159307-960b2e7fabc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYWolMjBNYWhhbCUyMEluZGlhJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcyMDAyOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "An ivory-white marble mausoleum on the right bank of the river Yamuna",
  },
  {
    id: 2,
    name: "Hawa Mahal",
    location: "Jaipur, Rajasthan",
    state: "Rajasthan",
    era: "Rajput",
    category: "Palace",
    image: "https://images.unsplash.com/photo-1691477562873-b0769bd80c7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIYXdhJTIwTWFoYWwlMjBKYWlwdXIlMjBwYWxhY2V8ZW58MXx8fHwxNzcxOTk2MjkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A palace constructed of red and pink sandstone with 953 small windows",
  },
  {
    id: 3,
    name: "Golden Temple",
    location: "Amritsar, Punjab",
    state: "Punjab",
    era: "Sikh",
    category: "Temple",
    image: "https://images.unsplash.com/photo-1623059508779-2542c6e83753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHb2xkZW4lMjBUZW1wbGUlMjBBbXJpdHNhcnxlbnwxfHx8fDE3NzE5MzUwMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A prominent Sikh gurdwara located in the city of Amritsar",
  },
  {
    id: 4,
    name: "Qutub Minar",
    location: "Delhi",
    state: "Delhi",
    era: "Medieval",
    category: "Monument",
    image: "https://images.unsplash.com/photo-1686294137296-9f8a37300dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxRdXR1YiUyME1pbmFyJTIwRGVsaGklMjB0b3dlcnxlbnwxfHx8fDE3NzE5OTYyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A minaret and victory tower that forms part of the Qutb complex",
  },
  {
    id: 5,
    name: "Red Fort",
    location: "Delhi",
    state: "Delhi",
    era: "Mughal",
    category: "Fort",
    image: "https://images.unsplash.com/photo-1685790582503-1b2762d95407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSZWQlMjBGb3J0JTIwRGVsaGklMjBoZXJpdGFnZXxlbnwxfHx8fDE3NzIwMDI5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A historic fort in the city of Delhi that served as the main residence of the Mughal Emperors",
  },
  {
    id: 6,
    name: "Mysore Palace",
    location: "Mysore, Karnataka",
    state: "Karnataka",
    era: "Colonial",
    category: "Palace",
    image: "https://images.unsplash.com/photo-1637075735042-727375ffcb6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNeXNvcmUlMjBQYWxhY2UlMjBLYXJuYXRha2F8ZW58MXx8fHwxNzcxOTQ1MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A historical palace and a royal residence at Mysore",
  },
  {
    id: 7,
    name: "Konark Sun Temple",
    location: "Konark, Odisha",
    state: "Odisha",
    era: "Medieval",
    category: "Temple",
    image: "https://images.unsplash.com/photo-1677211352662-30e7775c7ce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLb25hcmslMjBTdW4lMjBUZW1wbGUlMjBPZGlzaGF8ZW58MXx8fHwxNzcyMDAyOTEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A 13th-century CE Sun Temple at Konark about 35 kilometres northeast of Puri",
  },
  {
    id: 8,
    name: "Meenakshi Temple",
    location: "Madurai, Tamil Nadu",
    state: "Tamil Nadu",
    era: "Ancient",
    category: "Temple",
    image: "https://images.unsplash.com/photo-1617385316361-ef3fe3ef3817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNZWVuYWtzaGklMjBUZW1wbGUlMjBNYWR1cmFpJTIwY29sb3JmdWx8ZW58MXx8fHwxNzcyMDAyOTEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A historic Hindu temple dedicated to Meenakshi, a form of Parvati",
  },
];

export function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedEra, setSelectedEra] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredMonuments = monuments.filter((monument) => {
    const matchesSearch =
      monument.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      monument.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesState = selectedState === "all" || monument.state === selectedState;
    const matchesEra = selectedEra === "all" || monument.era === selectedEra;
    const matchesCategory = selectedCategory === "all" || monument.category === selectedCategory;

    return matchesSearch && matchesState && matchesEra && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#FF9933] to-[#800000] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Indian Heritage</h1>
          <p className="text-xl text-white/90">Discover the magnificent monuments and historical sites of India</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <Card className="shadow-lg">
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search monuments, locations, or keywords..."
                  className="pl-12 h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Filter Toggle Button (Mobile) */}
              <Button
                variant="outline"
                className="w-full md:hidden gap-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {showFilters ? "Hide Filters" : "Show Filters"}
              </Button>

              {/* Filters */}
              <div className={`grid md:grid-cols-3 gap-4 ${showFilters ? "block" : "hidden md:grid"}`}>
                <div>
                  <label className="text-sm font-medium mb-2 block">State</label>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder="All States" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      <SelectItem value="Uttar Pradesh">Uttar Pradesh</SelectItem>
                      <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                      <SelectItem value="Punjab">Punjab</SelectItem>
                      <SelectItem value="Delhi">Delhi</SelectItem>
                      <SelectItem value="Karnataka">Karnataka</SelectItem>
                      <SelectItem value="Odisha">Odisha</SelectItem>
                      <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Era</label>
                  <Select value={selectedEra} onValueChange={setSelectedEra}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Eras" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Eras</SelectItem>
                      <SelectItem value="Ancient">Ancient</SelectItem>
                      <SelectItem value="Medieval">Medieval</SelectItem>
                      <SelectItem value="Mughal">Mughal</SelectItem>
                      <SelectItem value="Rajput">Rajput</SelectItem>
                      <SelectItem value="Colonial">Colonial</SelectItem>
                      <SelectItem value="Sikh">Sikh</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Temple">Temple</SelectItem>
                      <SelectItem value="Fort">Fort</SelectItem>
                      <SelectItem value="Palace">Palace</SelectItem>
                      <SelectItem value="Monument">Monument</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {filteredMonuments.length} Monument{filteredMonuments.length !== 1 ? "s" : ""} Found
          </h2>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Sort By
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMonuments.map((monument, index) => (
            <motion.div
              key={monument.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={monument.image}
                    alt={monument.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className="bg-[#FF9933] text-white">{monument.era}</Badge>
                    <Badge className="bg-white text-gray-900">{monument.category}</Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{monument.name}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{monument.location}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{monument.description}</p>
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

        {filteredMonuments.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-2">No monuments found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
