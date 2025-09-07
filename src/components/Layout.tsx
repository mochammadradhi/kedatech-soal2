import { Navbar } from "./Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white shadow-sm ">
        <Navbar />
      </header>
      <main className="flex-1">
        <div className=" mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>
      <footer className="bg-white py-4 border-t">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} ERP App - Keda Tech Test Mochammad Radhi
          Akbar. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
