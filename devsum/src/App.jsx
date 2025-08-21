import React from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "./App.css";
import "./index.css";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import ScrollToTop from "./ScrollToTop"; 

// Components
import Button from "./components/Button";
import Loader from "./components/Loader";
import FormInput from "./components/FormInput";
import NotFound from "./components/NotFound";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer";

// Pages
import HomePage from './pages/HomePage';
import Footer from './components/Footer';
import "./index.css";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
=========
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ContactUs from "./pages/ContactUs";
import './App.css';

// Import your pages (create them if not already)
>>>>>>>>> Temporary merge branch 2

function App() {
  return (
    <>
      <Router>
      <Navbar />
      <Routes>
<<<<<<<<< Temporary merge branch 1
        <Route path="/" element={<HomePage />} />
=========
         <Route path="/contact" element={<ContactUs />} />
     
        {/* Add more routes as needed */}
>>>>>>>>> Temporary merge branch 2
      </Routes>
      <Footer />
    </Router>
    </>
  );
}

export default App;
