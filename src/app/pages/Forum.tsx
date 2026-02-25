import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Search, Plus, TrendingUp, MessageSquare, ThumbsUp, Eye, Pin } from "lucide-react";
import { useState } from "react";

const categories = [
  { name: "All Topics", count: 1234, color: "bg-gray-100 text-gray-700" },
  { name: "Monuments", count: 456, color: "bg-orange-100 text-orange-700" },
  { name: "History", count: 342, color: "bg-blue-100 text-blue-700" },
  { name: "Architecture", count: 289, color: "bg-purple-100 text-purple-700" },
  { name: "Culture", count: 147, color: "bg-green-100 text-green-700" },
];

const threads = [
  {
    id: 1,
    title: "What are the best monuments to visit in Rajasthan?",
    author: "Priya Sharma",
    avatar: "PS",
    category: "Monuments",
    replies: 24,
    views: 342,
    likes: 18,
    isPinned: true,
    lastActivity: "2 hours ago",
  },
  {
    id: 2,
    title: "Understanding Mughal Architecture: A Comprehensive Guide",
    author: "Dr. Raj Kumar",
    avatar: "RK",
    category: "Architecture",
    replies: 45,
    views: 876,
    likes: 52,
    isPinned: false,
    lastActivity: "5 hours ago",
  },
  {
    id: 3,
    title: "Hidden gems in South India - Share your discoveries!",
    author: "Anita Desai",
    avatar: "AD",
    category: "Culture",
    replies: 67,
    views: 1234,
    likes: 89,
    isPinned: false,
    lastActivity: "1 day ago",
  },
  {
    id: 4,
    title: "The symbolism behind temple architecture",
    author: "Vikram Singh",
    avatar: "VS",
    category: "Architecture",
    replies: 32,
    views: 567,
    likes: 41,
    isPinned: false,
    lastActivity: "2 days ago",
  },
  {
    id: 5,
    title: "Planning a heritage tour: Tips and recommendations",
    author: "Meera Joshi",
    avatar: "MJ",
    category: "Monuments",
    replies: 58,
    views: 923,
    likes: 73,
    isPinned: false,
    lastActivity: "3 days ago",
  },
];

const popularThreads = [
  { title: "Top 10 UNESCO World Heritage Sites in India", replies: 156 },
  { title: "Ancient Indian engineering marvels", replies: 98 },
  { title: "Best time to visit different monuments", replies: 87 },
];

const activeMembers = [
  { name: "Dr. Raj Kumar", posts: 342, badge: "Expert" },
  { name: "Priya Sharma", posts: 289, badge: "Contributor" },
  { name: "Vikram Singh", posts: 234, badge: "Guide" },
];

export function Forum() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#FF9933] to-[#800000] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Discussion Forum</h1>
          <p className="text-xl text-white/90">
            Connect with heritage enthusiasts, share knowledge, and learn together
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Forum */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Create */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex gap-3 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      placeholder="Search discussions..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button className="bg-[#FF9933] hover:bg-[#e68a2e] gap-2">
                    <Plus className="w-5 h-5" />
                    New Thread
                  </Button>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${category.color}`}
                    >
                      {category.name} ({category.count})
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="recent" className="space-y-4">
              <TabsList>
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="unanswered">Unanswered</TabsTrigger>
              </TabsList>

              <TabsContent value="recent" className="space-y-4">
                {threads.map((thread) => (
                  <Card key={thread.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FF9933] to-[#800000] flex items-center justify-center text-white font-medium flex-shrink-0">
                          {thread.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-2 mb-2">
                            {thread.isPinned && (
                              <Pin className="w-4 h-4 text-[#FF9933] flex-shrink-0 mt-1" />
                            )}
                            <h3 className="font-semibold text-lg hover:text-[#FF9933] cursor-pointer">
                              {thread.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                            <span>by {thread.author}</span>
                            <Badge variant="secondary">{thread.category}</Badge>
                            <span>• {thread.lastActivity}</span>
                          </div>
                          <div className="flex items-center gap-6 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <MessageSquare className="w-4 h-4" />
                              <span>{thread.replies} replies</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              <span>{thread.views} views</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <ThumbsUp className="w-4 h-4" />
                              <span>{thread.likes} likes</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="popular" className="space-y-4">
                {threads
                  .sort((a, b) => b.likes - a.likes)
                  .map((thread) => (
                    <Card key={thread.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FF9933] to-[#800000] flex items-center justify-center text-white font-medium flex-shrink-0">
                            {thread.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg hover:text-[#FF9933] cursor-pointer mb-2">
                              {thread.title}
                            </h3>
                            <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                              <span>by {thread.author}</span>
                              <Badge variant="secondary">{thread.category}</Badge>
                            </div>
                            <div className="flex items-center gap-6 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <MessageSquare className="w-4 h-4" />
                                <span>{thread.replies} replies</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <ThumbsUp className="w-4 h-4 text-[#FF9933]" />
                                <span className="text-[#FF9933] font-medium">{thread.likes} likes</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>

              <TabsContent value="unanswered">
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-2xl font-bold mb-2">All questions answered!</h3>
                  <p className="text-gray-600">Our community is active and helpful</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Popular Threads */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#FF9933]" />
                  <h3 className="font-semibold">Popular Threads</h3>
                </div>
                <div className="space-y-3">
                  {popularThreads.map((thread, index) => (
                    <div key={index} className="pb-3 border-b border-gray-200 last:border-0">
                      <p className="text-sm font-medium hover:text-[#FF9933] cursor-pointer mb-1">
                        {thread.title}
                      </p>
                      <p className="text-xs text-gray-600">{thread.replies} replies</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Members */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Active Members</h3>
                <div className="space-y-4">
                  {activeMembers.map((member, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF9933] to-[#800000] flex items-center justify-center text-white font-medium">
                        {member.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{member.name}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {member.badge}
                          </Badge>
                          <span className="text-xs text-gray-600">{member.posts} posts</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Forum Guidelines */}
            <Card className="bg-gradient-to-br from-[#FF9933]/10 to-[#FFD700]/10">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4">Forum Guidelines</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Be respectful and courteous</li>
                  <li>• Stay on topic</li>
                  <li>• No spam or self-promotion</li>
                  <li>• Share accurate information</li>
                  <li>• Help others learn</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
