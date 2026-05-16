import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";

import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import MySongs from "./pages/MySongs";
import AdminMySongs from './admin/pages/AdminMySongs';
import AdminProfile from './admin/pages/AdminProfile';
import ForgetPassword from "./pages/ForgetPassword";
import { Toaster } from "sonner";
import ProtectedRoute from "./admin/ProtectedRoute";
import DashboardLayout from './admin/DashboardLayout';
import DashboardHome from "./admin/DashboardHome";
import UploadSong from "./admin/pages/UploadSong";
import Navbar from "./component/Navbar";
import EditSong from "./admin/pages/EditSong";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/signup", element: <Signup /> },
      { path: "/login", element: <Login /> },
      { path: "/my-songs", element: <MySongs /> },
      { path: "/forgetPassword", element: <ForgetPassword /> },
    ],
  },

  {
    path: "/dashboard",
    element: (
      <ProtectedRoute adminOnly={true}>
        <Navbar />
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardHome />,
      },
      {
        path: "edit-song/:songId",
        element: <EditSong />
      },
      {
        path: "my-songs",
        element: <AdminMySongs />,
      },
      {
        path: "upload",
        element: <UploadSong />,
      },
      {
        path: "profile",
        element: <AdminProfile />,
      },
    ],
  },
]);

export default function App() {
  return (
    <div>
      <RouterProvider router={router} />
      <Toaster />
    </div>
  )
}