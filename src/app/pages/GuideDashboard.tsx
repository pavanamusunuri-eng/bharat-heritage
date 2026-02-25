import { DashboardLayout } from "../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Video, Calendar, Users, MessageSquare, Upload, Clock, MapPin } from "lucide-react";

const menuItems = [
  { icon: Calendar, label: "Schedule Tour", path: "/dashboard/guide" },
  { icon: Video, label: "My Tours", path: "/dashboard/guide" },
  { icon: Users, label: "Participants", path: "/dashboard/guide" },
  { icon: MessageSquare, label: "Messages", path: "/dashboard/guide" },
  { icon: Upload, label: "Materials", path: "/dashboard/guide" },
];

const upcomingTours = [
  {
    id: 1,
    title: "Rajasthan Heritage Tour",
    date: "March 1, 2026",
    time: "10:00 AM - 11:30 AM",
    participants: 24,
    status: "Confirmed",
  },
  {
    id: 2,
    title: "Mughal Architecture Deep Dive",
    date: "March 3, 2026",
    time: "2:00 PM - 3:30 PM",
    participants: 18,
    status: "Confirmed",
  },
  {
    id: 3,
    title: "South Indian Temples",
    date: "March 5, 2026",
    time: "11:00 AM - 12:30 PM",
    participants: 12,
    status: "Pending",
  },
];

const pastTours = [
  { title: "Golden Temple Experience", date: "Feb 20, 2026", participants: 32, rating: 4.8 },
  { title: "Delhi Heritage Walk", date: "Feb 15, 2026", participants: 28, rating: 4.9 },
  { title: "Ajanta & Ellora Caves", date: "Feb 10, 2026", participants: 20, rating: 4.7 },
];

export function GuideDashboard() {
  return (
    <DashboardLayout menuItems={menuItems} userRole="Tour Guide">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Tour Guide Dashboard</h1>
          <p className="text-gray-600">Manage your virtual tours and connect with participants</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Tours</CardDescription>
              <CardTitle className="text-3xl">48</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">3 scheduled this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Participants</CardDescription>
              <CardTitle className="text-3xl">1,247</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">+125 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Average Rating</CardDescription>
              <CardTitle className="text-3xl">4.8 ⭐</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">Excellent feedback</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Earnings (Mock)</CardDescription>
              <CardTitle className="text-3xl">₹45K</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="schedule" className="space-y-4">
          <TabsList>
            <TabsTrigger value="schedule">Schedule New Tour</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming Tours</TabsTrigger>
            <TabsTrigger value="past">Past Tours</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
          </TabsList>

          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle>Schedule a New Virtual Tour</CardTitle>
                <CardDescription>Create an immersive heritage experience</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="tour-title">Tour Title</Label>
                    <Input
                      id="tour-title"
                      placeholder="e.g., Exploring the Taj Mahal"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tour-date">Date</Label>
                      <Input
                        id="tour-date"
                        type="date"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tour-time">Time</Label>
                      <Input
                        id="tour-time"
                        type="time"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      placeholder="90"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Monument/Location</Label>
                    <Input
                      id="location"
                      placeholder="Select monument"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Tour Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what participants will learn and experience..."
                      className="min-h-[120px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="max-participants">Max Participants</Label>
                    <Input
                      id="max-participants"
                      type="number"
                      placeholder="30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <select
                      id="language"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                    >
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Tamil</option>
                      <option>Bengali</option>
                      <option>Telugu</option>
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Schedule Tour
                    </Button>
                    <Button type="button" variant="outline">
                      Save as Draft
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upcoming">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Tours</CardTitle>
                <CardDescription>Your scheduled virtual tours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingTours.map((tour) => (
                    <div
                      key={tour.id}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-medium mb-2">{tour.title}</h4>
                          <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{tour.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>{tour.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4" />
                              <span>{tour.participants} participants</span>
                            </div>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            tour.status === "Confirmed"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {tour.status}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                          Start Tour
                        </Button>
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          Message Participants
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="past">
            <Card>
              <CardHeader>
                <CardTitle>Past Tours</CardTitle>
                <CardDescription>Review your completed tours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pastTours.map((tour, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium mb-1">{tour.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{tour.date}</span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {tour.participants} participants
                          </span>
                          <span className="flex items-center gap-1">
                            ⭐ {tour.rating}
                          </span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        View Feedback
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="materials">
            <Card>
              <CardHeader>
                <CardTitle>Tour Materials</CardTitle>
                <CardDescription>Upload reference materials and resources</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-[#FF9933] transition-colors cursor-pointer">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                      <Upload className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Upload Tour Materials</p>
                      <p className="text-sm text-gray-600">PDFs, images, videos, and documents</p>
                    </div>
                    <Button className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Choose Files
                    </Button>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {["Taj Mahal History.pdf", "Architecture Guide.pdf", "Virtual Tour Script.docx"].map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center">
                          📄
                        </div>
                        <span className="font-medium">{file}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Download
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 border-red-600">
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
