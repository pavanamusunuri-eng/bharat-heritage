import { DashboardLayout } from "../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { PenTool, FileText, Image, Video, BarChart, Edit, Trash2, Eye } from "lucide-react";

const menuItems = [
  { icon: PenTool, label: "Create Content", path: "/dashboard/creator" },
  { icon: FileText, label: "My Articles", path: "/dashboard/creator" },
  { icon: Image, label: "Media Library", path: "/dashboard/creator" },
  { icon: Video, label: "Virtual Tours", path: "/dashboard/creator" },
  { icon: BarChart, label: "Analytics", path: "/dashboard/creator" },
];

const myArticles = [
  { id: 1, title: "The Architectural Marvel of Taj Mahal", status: "Published", views: 1234, date: "Feb 15, 2026" },
  { id: 2, title: "Mughal Dynasty: A Cultural Legacy", status: "Published", views: 856, date: "Feb 10, 2026" },
  { id: 3, title: "Hidden Gems of Rajasthan", status: "Draft", views: 0, date: "Feb 20, 2026" },
  { id: 4, title: "Ancient Temples of South India", status: "Under Review", views: 0, date: "Feb 18, 2026" },
];

export function CreatorDashboard() {
  return (
    <DashboardLayout menuItems={menuItems} userRole="Content Creator">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Content Creator Dashboard</h1>
          <p className="text-gray-600">Create and manage your heritage content</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Articles</CardDescription>
              <CardTitle className="text-3xl">24</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">4 published this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Views</CardDescription>
              <CardTitle className="text-3xl">12.5K</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">+18% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Engagement Rate</CardDescription>
              <CardTitle className="text-3xl">85%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">Above average</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Followers</CardDescription>
              <CardTitle className="text-3xl">342</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">+23 this week</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="create" className="space-y-4">
          <TabsList>
            <TabsTrigger value="create">Create New</TabsTrigger>
            <TabsTrigger value="manage">Manage Content</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
          </TabsList>

          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle>Create New Article</CardTitle>
                <CardDescription>Share your knowledge about Indian heritage</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Article Title</Label>
                    <Input
                      id="title"
                      placeholder="Enter a compelling title for your article"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                    >
                      <option>Select a category</option>
                      <option>Temples</option>
                      <option>Forts</option>
                      <option>Palaces</option>
                      <option>Monuments</option>
                      <option>Cultural Practices</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                      id="content"
                      placeholder="Write your article content here..."
                      className="min-h-[300px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags</Label>
                    <Input
                      id="tags"
                      placeholder="heritage, culture, history (comma separated)"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cover">Cover Image</Label>
                    <Input
                      id="cover"
                      type="file"
                      accept="image/*"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Publish Article
                    </Button>
                    <Button type="button" variant="outline">
                      Save as Draft
                    </Button>
                    <Button type="button" variant="outline">
                      Preview
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="manage">
            <Card>
              <CardHeader>
                <CardTitle>My Articles</CardTitle>
                <CardDescription>Manage and edit your published content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myArticles.map((article) => (
                    <div
                      key={article.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{article.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            article.status === "Published"
                              ? "bg-green-100 text-green-700"
                              : article.status === "Draft"
                              ? "bg-gray-100 text-gray-700"
                              : "bg-orange-100 text-orange-700"
                          }`}>
                            {article.status}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {article.views} views
                          </span>
                          <span>{article.date}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="gap-2">
                          <Edit className="w-4 h-4" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="gap-2 text-red-600 border-red-600 hover:bg-red-50">
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="media">
            <Card>
              <CardHeader>
                <CardTitle>Media Library</CardTitle>
                <CardDescription>Upload and manage images and videos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-[#FF9933] transition-colors cursor-pointer">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                      <Image className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Upload Media Files</p>
                      <p className="text-sm text-gray-600">Drag and drop or click to browse</p>
                    </div>
                    <Button className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Choose Files
                    </Button>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div key={i} className="aspect-square bg-gray-100 rounded-lg relative group overflow-hidden">
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button size="sm" variant="outline" className="bg-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="bg-white text-red-600">
                          <Trash2 className="w-4 h-4" />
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
