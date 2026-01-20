import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/mytailwind.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import StudentForm from "./pages/StudentForm";

function App() {
  return (
    <Router>
      <Header />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/student_form" element={<StudentForm />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<SignUp />} />
</Routes>
   
      
      <Footer />
    </Router>
  );
}

export default App;
