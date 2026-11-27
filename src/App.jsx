
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Education from "./pages/Education";
import Contact from "./pages/Contact";
import MyProjects from "./pages/MyProjects";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-black min-h-screen flex flex-col">

        {/* Navbar stays on every page */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<MyProjects />} />
          </Routes>
        </main>

        {/* Footer stays on every page */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
