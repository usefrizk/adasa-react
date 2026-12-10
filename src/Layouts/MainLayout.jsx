import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ScrollToTop from "../Components/ScrollToTop";

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="mx-auto max-w-[1200px] px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}