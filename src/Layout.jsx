import React from "react";
import Navbar from "./components/Home/navbar/Navbar";
import TopNav from "./components/Home/navbar/TopNav";
import { Outlet } from "react-router";
import Footer from "./components/Footer";

export default function Layout() {
  return (
    <main>
      <TopNav />
      <Outlet />
      <Footer />
    </main>
  );
}
