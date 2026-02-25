import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { MapPin, Calendar, Award, Edit, Mail, Phone, Globe, Bookmark, Clock, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const userStats = [
  { label: "Monuments Explored", value: 24, icon: MapPin, color: "text-[#FF9933]" },
  { label: "Virtual Tours", value: 8, icon: Calendar, color: "text-[#000080]" },
  { label: "Forum Posts", value: 56, icon: TrendingUp, color: "text-[#800000]" },
  { label: "Achievements", value: 12, icon: Award, color: "text-[#FFD700]" },
];

const savedMonuments = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra, UP",
    image: "https://images.unsplash.com/photo-1671375159307-960b2e7fabc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYWolMjBNYWhhbCUyMEluZGlhJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcyMDAyOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Golden Temple",
    location: "Amritsar, Punjab",
    image: "https://images.unsplash.com/photo-1623059508779-2542c6e83753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHb2xkZW4lMjBUZW1wbGUlMjBBbXJpdHNhcnxlbnwxfHx8fDE3NzE5MzUwMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Qutub Minar",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1686294137296-9f8a37300dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxRdXR1YiUyME1pbmFyJTIwRGVsaGklMjB0b3dlcnxlbnwxfHx8fDE3NzE5OTYyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

const recentActivity = [
  { action: "Completed virtual tour", item: "Taj Mahal Experience", time: "2 hours ago" },
  { action: "Bookmarked monument", item: "Hawa Mahal", time: "1 day ago" },
  { action: "Posted in forum", item: "Rajasthan Heritage Discussion", time: "3 days ago" },
  { action: "Unlocked achievement", item: "Heritage Explorer 🏆", time: "5 days ago" },
];

const achievements = [
  { icon: "🏆", title: "Heritage Explorer", progress: 100, unlocked: true },
  { icon: "📚", title: "Knowledge Seeker", progress: 100, unlocked: true },
  { icon: "🎓", title: "Culture Expert", progress: 60, unlocked: false },
  { icon: "⭐", title: "Community Star", progress: 30, unlocked: false },
  { icon: "🌟", title: "Master Guide", progress: 0, unlocked: false },
  { icon: "👑", title: "Heritage Champion", progress: 0, unlocked: false },
];

export function Profile() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#FF9933] to-[#800000] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white flex items-center justify-center text-6xl">
              👤
            </div>
            <div className="text-center md:text-left flex-1">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                <h1 className="text-4xl font-bold">Priya Sharma</h1>
                <Badge className="bg-white text-[#FF9933]">Cultural Enthusiast</Badge>
              </div>
              <p className="text-xl text-white/90 mb-4">Passionate about Indian heritage and culture</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Mumbai, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Joined January 2025</span>
                </div>
              </div>
            </div>
            <Button className="bg-white text-[#FF9933] hover:bg-gray-100 gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid md:grid-cols-4 gap-4">
          {userStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tabs */}
            <Tabs defaultValue="activity" className="space-y-6">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="saved">Saved</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="activity">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-200 last:border-0">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF9933] to-[#800000] flex items-center justify-center flex-shrink-0">
                            <Clock className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{activity.action}</p>
                            <p className="text-sm text-gray-600">{activity.item}</p>
                            <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="saved">
                <Card>
                  <CardHeader>
                    <CardTitle>Saved Monuments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {savedMonuments.map((monument) => (
                        <div key={monument.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                          <ImageWithFallback
                            src={monument.image}
                            alt={monument.name}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-4">
                            <h3 className="font-semibold mb-1">{monument.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                              <MapPin className="w-3 h-3" />
                              <span>{monument.location}</span>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" className="flex-1 bg-[#FF9933] hover:bg-[#e68a2e]">
                                View
                              </Button>
                              <Button size="sm" variant="outline">
                                <Bookmark className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="achievements">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Achievements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {achievements.map((achievement, index) => (
                        <div
                          key={index}
                          className={`p-4 border rounded-lg ${
                            achievement.unlocked ? "border-[#FF9933] bg-orange-50" : "border-gray-200"
                          }`}
                        >
                          <div className="flex items-start gap-3 mb-3">
                            <div className="text-4xl">{achievement.icon}</div>
                            <div className="flex-1">
                              <h3 className="font-semibold">{achievement.title}</h3>
                              {achievement.unlocked ? (
                                <Badge className="bg-[#FF9933] text-white mt-1">Unlocked ✓</Badge>
                              ) : (
                                <div className="mt-2">
                                  <Progress value={achievement.progress} className="h-2 mb-1" />
                                  <span className="text-xs text-gray-600">{achievement.progress}% complete</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Settings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue="Priya Sharma" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input id="email" type="email" defaultValue="priya.sharma@example.com" className="pl-10" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input id="phone" defaultValue="+91 98765 43210" className="pl-10" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input id="location" defaultValue="Mumbai, India" className="pl-10" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input id="website" placeholder="https://yourwebsite.com" className="pl-10" />
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button type="submit" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                          Save Changes
                        </Button>
                        <Button type="button" variant="outline">
                          Cancel
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Learning Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#FF9933]" />
                  Learning Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Heritage Knowledge</span>
                    <span className="text-sm text-gray-600">75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Cultural Understanding</span>
                    <span className="text-sm text-gray-600">60%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Community Engagement</span>
                    <span className="text-sm text-gray-600">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-gradient-to-br from-[#FF9933]/10 to-[#FFD700]/10">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-4xl mb-2">🔥</div>
                  <p className="text-2xl font-bold mb-1">7 Days</p>
                  <p className="text-sm text-gray-600">Current Streak</p>
                </div>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card>
              <CardHeader>
                <CardTitle>Your Badges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {["🏆", "📚", "🎓", "⭐", "🌟", "👑"].map((badge, index) => (
                    <div
                      key={index}
                      className={`aspect-square rounded-lg flex items-center justify-center text-3xl ${
                        index < 2 ? "bg-gradient-to-br from-[#FF9933]/20 to-[#FFD700]/20" : "bg-gray-100 opacity-50"
                      }`}
                    >
                      {badge}
                    </div>
                  ))}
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
