import { DashboardLayout } from "../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { LayoutDashboard, Users, FileText, Video, BarChart3, Settings, CheckCircle, XCircle, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/dashboard/admin" },
  { icon: Users, label: "Manage Users", path: "/dashboard/admin" },
  { icon: FileText, label: "Manage Content", path: "/dashboard/admin" },
  { icon: Video, label: "Virtual Tours", path: "/dashboard/admin" },
  { icon: BarChart3, label: "Analytics", path: "/dashboard/admin" },
  { icon: Settings, label: "Settings", path: "/dashboard/admin" },
];

const statsData = [
  { name: "Jan", users: 400, content: 240, tours: 120 },
  { name: "Feb", users: 600, content: 380, tours: 190 },
  { name: "Mar", users: 800, content: 520, tours: 280 },
  { name: "Apr", users: 1200, content: 730, tours: 420 },
  { name: "May", users: 1600, content: 940, tours: 580 },
  { name: "Jun", users: 2000, content: 1200, tours: 720 },
];

const categoryData = [
  { name: "Temples", value: 400 },
  { name: "Forts", value: 300 },
  { name: "Palaces", value: 200 },
  { name: "Monuments", value: 278 },
];

const COLORS = ["#FF9933", "#000080", "#800000", "#FFD700"];

const pendingApprovals = [
  { id: 1, title: "Virtual Tour: Ajanta Caves", author: "Raj Kumar", type: "Tour", status: "pending" },
  { id: 2, title: "Article: History of Qutub Minar", author: "Priya Sharma", type: "Content", status: "pending" },
  { id: 3, title: "Virtual Tour: Hampi Ruins", author: "Anita Desai", type: "Tour", status: "pending" },
];

const recentUsers = [
  { id: 1, name: "Amit Patel", role: "Enthusiast", joined: "2 hours ago" },
  { id: 2, name: "Sneha Reddy", role: "Creator", joined: "5 hours ago" },
  { id: 3, name: "Vikram Singh", role: "Guide", joined: "1 day ago" },
  { id: 4, name: "Meera Joshi", role: "Enthusiast", joined: "2 days ago" },
];

export function AdminDashboard() {
  return (
    <DashboardLayout menuItems={menuItems} userRole="Admin">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your platform and monitor activity</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Users</CardDescription>
              <CardTitle className="text-3xl">2,847</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Content Items</CardDescription>
              <CardTitle className="text-3xl">1,234</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">+8% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Virtual Tours</CardDescription>
              <CardTitle className="text-3xl">89</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-green-600">+15% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Pending Approvals</CardDescription>
              <CardTitle className="text-3xl">12</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-orange-600">Requires attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Platform Growth</CardTitle>
              <CardDescription>Users, content, and tours over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={statsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#FF9933" strokeWidth={2} />
                  <Line type="monotone" dataKey="content" stroke="#000080" strokeWidth={2} />
                  <Line type="monotone" dataKey="tours" stroke="#800000" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Content Categories</CardTitle>
              <CardDescription>Distribution by monument type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => entry.name}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different management sections */}
        <Tabs defaultValue="approvals" className="space-y-4">
          <TabsList>
            <TabsTrigger value="approvals">Pending Approvals</TabsTrigger>
            <TabsTrigger value="users">Recent Users</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="approvals">
            <Card>
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>Review and approve content submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Clock className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{item.title}</h4>
                          <p className="text-sm text-gray-600">By {item.author} • {item.type}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="gap-2 text-green-600 border-green-600 hover:bg-green-50">
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="gap-2 text-red-600 border-red-600 hover:bg-red-50">
                          <XCircle className="w-4 h-4" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Recent Users</CardTitle>
                <CardDescription>Latest user registrations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF9933] to-[#800000] flex items-center justify-center text-white">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-gray-600">{user.role} • {user.joined}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        View Profile
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>System Reports</CardTitle>
                <CardDescription>Generate and download reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-2">User Activity Report</h4>
                    <p className="text-sm text-gray-600 mb-4">Detailed analysis of user engagement and activity</p>
                    <Button size="sm" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Generate Report
                    </Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-2">Content Performance Report</h4>
                    <p className="text-sm text-gray-600 mb-4">Track views, engagement, and popular content</p>
                    <Button size="sm" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Generate Report
                    </Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-2">Revenue & Analytics Report</h4>
                    <p className="text-sm text-gray-600 mb-4">Financial overview and key metrics</p>
                    <Button size="sm" className="bg-[#FF9933] hover:bg-[#e68a2e]">
                      Generate Report
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
