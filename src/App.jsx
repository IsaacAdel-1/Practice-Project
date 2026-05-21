import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import Navbar from "./Navbar";

import Home from "./Home";

import Footer from "./Footer";

import BooksNav from "./BooksNav";

import Books from "./Books";
import AvarisNavbar from "./AvarisNavbar";
import AvarisHome from "./AvarisHome";

import OurPortfolio from "./OurPortfolio";
import VideoPlayer from "./VideoPlayer";
// import './App.css'
import { BrowserRouter, BrowserRouter as Router } from "react-router-dom"; // <--- الخطوة 1
import RouterComponent from "./RouterComponent"; // <--- الخطوة 2 (تأكد من المسار)
// import FetchData  from "./try";
function App() {
  return (
    <>
    
      
      <RouterComponent/>
   
    </>
  );
}

export default App;
