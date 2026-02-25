import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { AdminDashboard } from "./pages/AdminDashboard";
import { EnthusiastDashboard } from "./pages/EnthusiastDashboard";
import { CreatorDashboard } from "./pages/CreatorDashboard";
import { GuideDashboard } from "./pages/GuideDashboard";
import { Explore } from "./pages/Explore";
import { MonumentDetails } from "./pages/MonumentDetails";
import { VirtualTour } from "./pages/VirtualTour";
import { Forum } from "./pages/Forum";
import { Profile } from "./pages/Profile";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/dashboard/admin",
    Component: AdminDashboard,
  },
  {
    path: "/dashboard/enthusiast",
    Component: EnthusiastDashboard,
  },
  {
    path: "/dashboard/creator",
    Component: CreatorDashboard,
  },
  {
    path: "/dashboard/guide",
    Component: GuideDashboard,
  },
  {
    path: "/explore",
    Component: Explore,
  },
  {
    path: "/monument/:id",
    Component: MonumentDetails,
  },
  {
    path: "/virtual-tour/:id",
    Component: VirtualTour,
  },
  {
    path: "/forum",
    Component: Forum,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
