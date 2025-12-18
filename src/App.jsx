import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Register from "./pages/Register";

import { ProfileProvider } from "./context/ProfileContext";
import ViewProfile from "./pages/ViewProfile";
import EditProfile from "./pages/EditProfile";

import { FilterProvider } from "./context/FilterContext";
import Products from "./pages/Products";

import { RegistrationProvider } from "./context/RegistrationContext";
import RegistrationPage from "./pages/RegistrationPage";

import { TodoProvider } from "./context/TodoContext";
import { ThemeProvider } from "./context/ThemeContext";
import TodoPage from "./pages/TodoPage";

import { GalleryProvider } from "./context/GalleryContext";
import GalleryPage from "./pages/GalleryPage";

const isAuth = () => localStorage.getItem("user");

const PrivateRoute = () => (isAuth() ? <Outlet /> : <Navigate to="/login" />);

const ProfileWrapper = () => (
  <ProfileProvider>
    <Outlet />
  </ProfileProvider>
);

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <BrowserRouter>
      {isAuth() && <Header toggle={() => setOpen(!open)} />}

      <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-purple-100">
        {isAuth() && <Sidebar open={open} close={() => setOpen(false)} />}

        <main className="flex-1 p-8">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register-user" element={<Register />} />

            <Route element={<PrivateRoute />}>
              <Route path="/" element={<HomePage />} />

              <Route path="/profile" element={<ProfileWrapper />}>
                <Route index element={<ViewProfile />} />
                <Route path="edit" element={<EditProfile />} />
              </Route>

              <Route
                path="/products"
                element={
                  <FilterProvider>
                    <Products />
                  </FilterProvider>
                }
              />

              <Route
                path="/register"
                element={
                  <RegistrationProvider>
                    <RegistrationPage />
                  </RegistrationProvider>
                }
              />

              <Route
                path="/todos"
                element={
                  <ThemeProvider>
                    <TodoProvider>
                      <TodoPage />
                    </TodoProvider>
                  </ThemeProvider>
                }
              />

              <Route
                path="/gallery"
                element={
                  <GalleryProvider>
                    <GalleryPage />
                  </GalleryProvider>
                }
              />
            </Route>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
