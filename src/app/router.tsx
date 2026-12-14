import { createBrowserRouter, Navigate } from "react-router-dom";

import { AdminLayout } from "./layouts/AdminLayout";
import { PublicLayout } from "./layouts/PublicLayout";

import { NotFoundPage } from "../features/public/pages/NotFoundPage";
import { HomePage } from "../features/public/pages/HomePage";
import { SpeakingPage } from "../features/public/pages/SpeakingPage";
import { MediaPage } from "../features/public/pages/MediaPage";
import { EventsPage } from "../features/public/pages/EventsPage";
import { InsightsPage } from "../features/public/pages/InsightsPage";
import { InsightsArticlePage } from "../features/public/pages/InsightsArticlePage";
import { ResourcesPage } from "../features/public/pages/ResourcesPage";
import { TestimonialsPage } from "../features/public/pages/TestimonialsPage";
import { ContactPage } from "../features/public/pages/ContactPage";
import AboutPage from "../features/public/pages/AboutPage";

import { AdminDashboardPage } from "../features/admin/dashboard/pages/AdminDashboardPage";
import { AdminSectionPage } from "../features/admin/shared/pages/AdminSectionPage";
import { AdminPagesPage } from "../features/admin/pages/pages/AdminPagesPage";

import { AdminAuthProvider } from "../features/admin/auth/context/AdminAuthProvider";
import { RequireAdmin } from "../features/admin/auth/components/RequireAdmin";
import { AdminLoginPage } from "../features/admin/auth/pages/AdminLoginPage";
import { AdminProfilePage } from "../features/admin/profile/pages/AdminProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "speaking", element: <SpeakingPage /> },
      { path: "media", element: <MediaPage /> },
      { path: "events", element: <EventsPage /> },
      { path: "testimonials", element: <TestimonialsPage /> },
      { path: "insights", element: <InsightsPage /> },
      { path: "insights/:slug", element: <InsightsArticlePage /> },
      { path: "resources", element: <ResourcesPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    path: "/admin/login",
    element: (
      <AdminAuthProvider>
        <AdminLoginPage />
      </AdminAuthProvider>
    ),
  },
  {
    path: "/admin",
    element: (
      <AdminAuthProvider>
        <RequireAdmin>
          <AdminLayout />
        </RequireAdmin>
      </AdminAuthProvider>
    ),
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: "dashboard", element: <AdminDashboardPage /> },
      {
        path: "pages",
        element: <AdminPagesPage />,
      },
      {
      path: "profile",
      element: <AdminProfilePage />,
    },
      {
        path: "speaking-topics",
        element: (
          <AdminSectionPage
            title="Speaking topics"
            description="Shape the ideas and keynote topics David is known for."
          />
        ),
      },
      {
        path: "media",
        element: (
          <AdminSectionPage
            title="Media library"
            description="Keep images, videos and downloadable files organised."
          />
        ),
      },
      {
        path: "events",
        element: (
          <AdminSectionPage
            title="Events"
            description="Manage upcoming appearances and past speaking engagements."
          />
        ),
      },
      {
        path: "testimonials",
        element: (
          <AdminSectionPage
            title="Testimonials"
            description="Manage client feedback and stories of impact."
          />
        ),
      },
      {
        path: "insights",
        element: (
          <AdminSectionPage
            title="Insights"
            description="Create and organise articles, ideas and perspectives."
          />
        ),
      },
      {
        path: "resources",
        element: (
          <AdminSectionPage
            title="Resources"
            description="Manage downloadable resources and useful materials."
          />
        ),
      },
      {
        path: "inquiries",
        element: (
          <AdminSectionPage
            title="Booking inquiries"
            description="Review speaking requests and manage follow-ups."
          />
        ),
      },
      {
        path: "settings",
        element: (
          <AdminSectionPage
            title="Settings"
            description="Manage your website preferences and administrator settings."
          />
        ),
      },
      { path: "*", element: <Navigate to="/admin/dashboard" replace /> },
    ],
  },
]);
