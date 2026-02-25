import { useParams } from "react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Users, MessageSquare, HelpCircle, Volume2, VolumeX, Maximize, User } from "lucide-react";
import { useState } from "react";

const tourData: any = {
  1: {
    title: "Taj Mahal Virtual Experience",
    guide: "Dr. Vikram Singh",
    duration: "90 minutes",
    participants: 24,
    description: "An immersive 360° virtual tour of the iconic Taj Mahal",
  },
};

const chatMessages = [
  { id: 1, user: "Priya", message: "This is amazing! Can we see the interior?", time: "10:32 AM" },
  { id: 2, user: "Guide", message: "Yes, we'll explore the interior in just a moment!", time: "10:33 AM", isGuide: true },
  { id: 3, user: "Raj", message: "What year was this built?", time: "10:34 AM" },
  { id: 4, user: "Guide", message: "Construction began in 1632 and was completed in 1653.", time: "10:35 AM", isGuide: true },
];

const hotspots = [
  { id: 1, x: "30%", y: "40%", title: "Main Dome", description: "The iconic white marble dome" },
  { id: 2, x: "60%", y: "50%", title: "Minarets", description: "Four standing minarets" },
  { id: 3, x: "50%", y: "70%", title: "Reflecting Pool", description: "The beautiful water feature" },
];

export function VirtualTour() {
  const { id } = useParams();
  const tour = tourData[id || "1"];
  const [isMuted, setIsMuted] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [newMessage, setNewMessage] = useState("");

  if (!tour) {
    return <div>Tour not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />

      <div className="max-w-[1920px] mx-auto">
        <div className="grid lg:grid-cols-4 gap-0 h-[calc(100vh-4rem)]">
          {/* Main Tour View */}
          <div className="lg:col-span-3 relative bg-black">
            {/* 360° Tour Placeholder */}
            <div className="relative w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url(https://images.unsplash.com/photo-1671375159307-960b2e7fabc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYWolMjBNYWhhbCUyMEluZGlhJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcyMDAyOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)",
                }}
              >
                <div className="absolute inset-0 bg-black/30" />
              </div>

              {/* Interactive Hotspots */}
              {showHotspots &&
                hotspots.map((hotspot) => (
                  <div
                    key={hotspot.id}
                    className="absolute group cursor-pointer"
                    style={{ left: hotspot.x, top: hotspot.y }}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#FF9933] border-4 border-white animate-pulse" />
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block">
                      <div className="bg-white rounded-lg p-3 shadow-xl min-w-[200px]">
                        <p className="font-semibold text-sm mb-1">{hotspot.title}</p>
                        <p className="text-xs text-gray-600">{hotspot.description}</p>
                      </div>
                    </div>
                  </div>
                ))}

              {/* 360° Tour Indicator */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white/10 backdrop-blur-sm rounded-full p-8 border-2 border-white/20">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-2">360°</div>
                    <p className="text-sm">Drag to explore</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tour Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20"
                  >
                    <Maximize className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20 ${
                      showHotspots ? "bg-[#FF9933] border-[#FF9933]" : ""
                    }`}
                    onClick={() => setShowHotspots(!showHotspots)}
                  >
                    Show Hotspots
                  </Button>
                </div>

                <div className="text-white">
                  <p className="text-sm opacity-80">Live Tour</p>
                  <p className="font-semibold">Hosted by {tour.guide}</p>
                </div>
              </div>
            </div>

            {/* Top Info Bar */}
            <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/80 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-2">{tour.title}</h1>
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    <Badge className="bg-red-600 text-white animate-pulse">🔴 LIVE</Badge>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {tour.participants} watching
                    </span>
                    <span>{tour.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Chat & Info */}
          <div className="bg-white flex flex-col h-full">
            <Tabs defaultValue="chat" className="flex-1 flex flex-col">
              <div className="border-b border-gray-200 px-4">
                <TabsList className="w-full">
                  <TabsTrigger value="chat" className="flex-1">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Chat
                  </TabsTrigger>
                  <TabsTrigger value="qa" className="flex-1">
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Q&A
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="chat" className="flex-1 flex flex-col m-0">
                {/* Guide Info */}
                <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-[#FF9933]/10 to-[#FFD700]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FF9933] to-[#800000] flex items-center justify-center text-white font-bold">
                      VS
                    </div>
                    <div>
                      <p className="font-semibold">{tour.guide}</p>
                      <p className="text-sm text-gray-600">Heritage Expert & Tour Guide</p>
                    </div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-2 ${msg.isGuide ? "flex-row-reverse" : ""}`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                        msg.isGuide
                          ? "bg-gradient-to-r from-[#FF9933] to-[#800000]"
                          : "bg-gray-400"
                      }`}>
                        {msg.user.charAt(0)}
                      </div>
                      <div className={`flex-1 ${msg.isGuide ? "text-right" : ""}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{msg.user}</span>
                          <span className="text-xs text-gray-500">{msg.time}</span>
                        </div>
                        <div
                          className={`inline-block p-3 rounded-lg ${
                            msg.isGuide
                              ? "bg-[#FF9933] text-white"
                              : "bg-gray-100 text-gray-900"
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <Button className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Send
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="qa" className="flex-1 overflow-y-auto p-4 m-0">
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm">
                        A
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm mb-1">Amit Kumar</p>
                        <p className="text-sm text-gray-700">How long did it take to build the Taj Mahal?</p>
                      </div>
                    </div>
                    <div className="ml-11 pl-4 border-l-2 border-[#FF9933]">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium text-[#FF9933]">Guide:</span> Construction took approximately 22 years, from 1632 to 1653.
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm">
                        M
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm mb-1">Meera Joshi</p>
                        <p className="text-sm text-gray-700">What materials were used?</p>
                        <Button size="sm" variant="ghost" className="mt-2 text-xs text-gray-600">
                          Waiting for answer...
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <textarea
                      placeholder="Ask a question..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9933] resize-none"
                      rows={3}
                    />
                    <div className="flex justify-end mt-2">
                      <Button size="sm" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                        Ask Question
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
