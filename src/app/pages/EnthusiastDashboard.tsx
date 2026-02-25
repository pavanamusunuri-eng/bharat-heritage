import { DashboardLayout } from "../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Compass, Bookmark, MessageSquare, Award, TrendingUp, Clock, MapPin } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const menuItems = [
  { icon: Compass, label: "Explore", path: "/explore" },
  { icon: Bookmark, label: "My Bookmarks", path: "/dashboard/enthusiast" },
  { icon: MessageSquare, label: "Forum", path: "/forum" },
  { icon: Award, label: "Achievements", path: "/dashboard/enthusiast" },
  { icon: TrendingUp, label: "Progress", path: "/dashboard/enthusiast" },
];

const recentlyViewed = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra",
    image: "https://images.unsplash.com/photo-1671375159307-960b2e7fabc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYWolMjBNYWhhbCUyMEluZGlhJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcyMDAyOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    viewedAt: "2 hours ago",
  },
  {
    id: 4,
    name: "Qutub Minar",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1686294137296-9f8a37300dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxRdXR1YiUyME1pbmFyJTIwRGVsaGklMjB0b3dlcnxlbnwxfHx8fDE3NzE5OTYyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    viewedAt: "1 day ago",
  },
  {
    id: 3,
    name: "Golden Temple",
    location: "Amritsar",
    image: "https://images.unsplash.com/photo-1623059508779-2542c6e83753?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHb2xkZW4lMjBUZW1wbGUlMjBBbXJpdHNhcnxlbnwxfHx8fDE3NzE5MzUwMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    viewedAt: "2 days ago",
  },
];

const upcomingTours = [
  {
    id: 1,
    title: "Rajasthan Heritage Tour",
    guide: "Vikram Singh",
    date: "March 1, 2026",
    time: "10:00 AM",
    participants: 24,
  },
  {
    id: 2,
    title: "Temples of South India",
    guide: "Meera Joshi",
    date: "March 5, 2026",
    time: "2:00 PM",
    participants: 18,
  },
];

const achievements = [
  { icon: "🏆", title: "Heritage Explorer", description: "Visited 10 monuments", unlocked: true },
  { icon: "📚", title: "Knowledge Seeker", description: "Read 20 articles", unlocked: true },
  { icon: "🎓", title: "Culture Expert", description: "Complete 5 virtual tours", unlocked: false, progress: 60 },
  { icon: "⭐", title: "Community Star", description: "50 forum contributions", unlocked: false, progress: 30 },
];

export function EnthusiastDashboard() {
  return (
    <DashboardLayout menuItems={menuItems} userRole="Cultural Enthusiast">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
          <p className="text-gray-600">Continue your heritage exploration journey</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Monuments Explored</CardDescription>
              <CardTitle className="text-3xl">24</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={60} className="h-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Tours Completed</CardDescription>
              <CardTitle className="text-3xl">8</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={40} className="h-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Bookmarked</CardDescription>
              <CardTitle className="text-3xl">15</CardTitle>
            </CardHeader>
            <CardContent>
              <Button size="sm" variant="outline" className="w-full">
                View All
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Learning Streak</CardDescription>
              <CardTitle className="text-3xl">7 days</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">Keep going! 🔥</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recently Viewed */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recently Viewed</CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentlyViewed.map((monument) => (
                    <div key={monument.id} className="flex gap-4 p-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                      <ImageWithFallback
                        src={monument.image}
                        alt={monument.name}
                        className="w-24 h-24 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{monument.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                          <MapPin className="w-3 h-3" />
                          <span>{monument.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{monument.viewedAt}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Link to={`/monument/${monument.id}`}>
                          <Button size="sm" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                            Continue
                          </Button>
                        </Link>
                        <Button size="sm" variant="outline">
                          <Bookmark className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Tours */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Tours</CardTitle>
                <CardDescription>Join live virtual tours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingTours.map((tour) => (
                    <div key={tour.id} className="p-3 border border-gray-200 rounded-lg">
                      <h4 className="font-medium mb-2">{tour.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">Guide: {tour.guide}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <Clock className="w-3 h-3" />
                        <span>{tour.date} at {tour.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{tour.participants} joined</span>
                        <Button size="sm" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                          Join Tour
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle>Your Achievements</CardTitle>
            <CardDescription>Track your learning progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg text-center ${
                    achievement.unlocked ? "border-[#FF9933] bg-orange-50" : "border-gray-200"
                  }`}
                >
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h4 className="font-medium mb-1">{achievement.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                  {achievement.unlocked ? (
                    <span className="text-sm text-[#FF9933] font-medium">Unlocked! ✓</span>
                  ) : (
                    <div>
                      <Progress value={achievement.progress} className="h-2 mb-2" />
                      <span className="text-xs text-gray-500">{achievement.progress}% complete</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/explore">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#FF9933] to-[#FFD700] flex items-center justify-center">
                  <Compass className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-medium mb-2">Explore Monuments</h3>
                <p className="text-sm text-gray-600">Discover new heritage sites</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/forum">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#000080] to-[#800000] flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-medium mb-2">Discussion Forum</h3>
                <p className="text-sm text-gray-600">Connect with community</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/virtual-tour/1">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#800000] to-[#FFD700] flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-medium mb-2">Virtual Tours</h3>
                <p className="text-sm text-gray-600">Immersive experiences</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
