import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";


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

const ProfileWrapper = () => (
  <ProfileProvider>
    <Outlet />
  </ProfileProvider>
);

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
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
      </Routes>
    </BrowserRouter>
  );
}
