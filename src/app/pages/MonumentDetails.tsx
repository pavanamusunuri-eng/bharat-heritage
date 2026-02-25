import { useParams, Link } from "react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../components/ui/carousel";
import { MapPin, Calendar, Clock, User, Heart, Share2, BookOpen, Video, MessageSquare } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const monumentData: any = {
  1: {
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    era: "Mughal Era (1632-1653)",
    category: "Monument",
    image: "https://images.unsplash.com/photo-1671375159307-960b2e7fabc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYWolMjBNYWhhbCUyMEluZGlhJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcyMDAyOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.",
    history:
      "Construction of the Taj Mahal began in 1632 and was completed in 1653, employing thousands of artisans and craftsmen. The main designer was Ustad Ahmad Lahauri. The Taj Mahal was designated as a UNESCO World Heritage Site in 1983 for being 'the jewel of Muslim art in India and one of the universally admired masterpieces of the world's heritage.'",
    architecture:
      "The Taj Mahal incorporates and expands on design traditions of Persian and earlier Mughal architecture. Specific inspiration came from successful Timurid and Mughal buildings including the Gur-e Amir, Humayun's Tomb, Itmad-Ud-Daulah's Tomb, and the Jama Masjid in Delhi.",
    significance:
      "The Taj Mahal is widely considered one of the most beautiful buildings in the world and stands as a symbol of eternal love. It attracts millions of visitors each year and is India's top tourist attraction.",
    timeline: [
      { year: "1631", event: "Mumtaz Mahal passes away" },
      { year: "1632", event: "Construction begins" },
      { year: "1643", event: "Main building completed" },
      { year: "1653", event: "Entire complex completed" },
      { year: "1983", event: "UNESCO World Heritage Site designation" },
    ],
  },
};

const comments = [
  {
    id: 1,
    author: "Priya Sharma",
    avatar: "PS",
    date: "2 days ago",
    content: "The architecture is absolutely breathtaking! Visited last month and it was a dream come true.",
    likes: 24,
  },
  {
    id: 2,
    author: "Raj Kumar",
    avatar: "RK",
    date: "5 days ago",
    content: "Great historical information. The virtual tour is very well done and educational.",
    likes: 18,
  },
  {
    id: 3,
    author: "Anita Desai",
    avatar: "AD",
    date: "1 week ago",
    content: "As a history teacher, I find this platform incredibly useful for my students.",
    likes: 32,
  },
];

export function MonumentDetails() {
  const { id } = useParams();
  const monument = monumentData[id || "1"];

  if (!monument) {
    return <div>Monument not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-[500px]">
        <ImageWithFallback
          src={monument.image}
          alt={monument.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="bg-[#FF9933] text-white">{monument.era}</Badge>
              <Badge className="bg-white text-gray-900">{monument.category}</Badge>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">{monument.name}</h1>
            <div className="flex items-center gap-2 text-white/90 mb-6">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{monument.location}</span>
            </div>
            <div className="flex gap-3">
              <Link to={`/virtual-tour/${id}`}>
                <Button size="lg" className="bg-[#FF9933] hover:bg-[#e68a2e] gap-2">
                  <Video className="w-5 h-5" />
                  Start Virtual Tour
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-gray-900 gap-2">
                <Heart className="w-5 h-5" />
                Save
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-gray-900 gap-2">
                <Share2 className="w-5 h-5" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
                <TabsTrigger value="architecture">Architecture</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-2xl font-bold mb-4">About {monument.name}</h2>
                    <p className="text-gray-700 leading-relaxed mb-6">{monument.description}</p>
                    <div className="border-l-4 border-[#FF9933] pl-4 bg-orange-50 p-4 rounded">
                      <h3 className="font-semibold mb-2">Cultural Significance</h3>
                      <p className="text-gray-700">{monument.significance}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-2xl font-bold mb-4">Historical Background</h2>
                    <p className="text-gray-700 leading-relaxed">{monument.history}</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="architecture">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-2xl font-bold mb-4">Architectural Features</h2>
                    <p className="text-gray-700 leading-relaxed">{monument.architecture}</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-2xl font-bold mb-6">Timeline</h2>
                    <div className="space-y-6">
                      {monument.timeline.map((item: any, index: number) => (
                        <div key={index} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-full bg-[#FF9933] text-white flex items-center justify-center font-bold">
                              {index + 1}
                            </div>
                            {index < monument.timeline.length - 1 && (
                              <div className="w-0.5 h-full bg-gray-300 mt-2" />
                            )}
                          </div>
                          <div className="flex-1 pb-8">
                            <div className="flex items-center gap-2 mb-2">
                              <Calendar className="w-4 h-4 text-[#FF9933]" />
                              <span className="font-bold text-[#FF9933]">{item.year}</span>
                            </div>
                            <p className="text-gray-700">{item.event}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Gallery */}
            <Card className="mt-8">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-6">Photo Gallery</h2>
                <Carousel className="w-full">
                  <CarouselContent>
                    {[monument.image, monument.image, monument.image].map((img, index) => (
                      <CarouselItem key={index} className="md:basis-1/2">
                        <div className="p-1">
                          <ImageWithFallback
                            src={img}
                            alt={`${monument.name} view ${index + 1}`}
                            className="w-full h-64 object-cover rounded-lg"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </CardContent>
            </Card>

            {/* Discussion Section */}
            <Card className="mt-8">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6" />
                  Discussion
                </h2>
                <div className="space-y-6">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF9933] to-[#800000] flex items-center justify-center text-white font-medium">
                        {comment.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{comment.author}</span>
                          <span className="text-sm text-gray-500">• {comment.date}</span>
                        </div>
                        <p className="text-gray-700 mb-2">{comment.content}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <button className="flex items-center gap-1 text-gray-600 hover:text-[#FF9933]">
                            <Heart className="w-4 h-4" />
                            {comment.likes}
                          </button>
                          <button className="text-gray-600 hover:text-[#FF9933]">Reply</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <textarea
                    placeholder="Share your thoughts..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9933] resize-none"
                    rows={3}
                  />
                  <div className="flex justify-end mt-3">
                    <Button className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Post Comment
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Quick Info</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#FF9933] mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Best Time to Visit</p>
                      <p className="text-sm text-gray-600">October to March</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#FF9933] mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Open Hours</p>
                      <p className="text-sm text-gray-600">6:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-[#FF9933] mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Annual Visitors</p>
                      <p className="text-sm text-gray-600">7-8 million</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Content */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Related Monuments</h3>
                <div className="space-y-3">
                  {[
                    { id: 4, name: "Qutub Minar", location: "Delhi" },
                    { id: 5, name: "Red Fort", location: "Delhi" },
                    { id: 6, name: "Mysore Palace", location: "Karnataka" },
                  ].map((related) => (
                    <Link
                      key={related.id}
                      to={`/monument/${related.id}`}
                      className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <div className="w-12 h-12 bg-gray-200 rounded" />
                      <div>
                        <p className="font-medium text-sm">{related.name}</p>
                        <p className="text-xs text-gray-600">{related.location}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Resources */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Learning Resources</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <BookOpen className="w-4 h-4" />
                    Read Articles
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Video className="w-4 h-4" />
                    Watch Videos
                  </Button>
                  <Link to="/forum">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Join Discussion
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
