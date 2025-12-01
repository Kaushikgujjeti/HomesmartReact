import React, { use } from "react";
import Navbar from "../components/Navbar";
import MainPage from "./MainPage";
import Footer from "../components/Footer";
import Login from "./Login";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";

const WelcomePage = () => {
  const [navOption, setNavoption] = useState("MainPage");
  return (
    <>
      <Routes>
        <Route path="a" element="<navbar />" />
        <Route path="b" element="<MainPage />" />
        <Route path="c" element="<Login />" />
      </Routes>

      <Navbar optionClick={setNavoption} />
      {navOption === "MainPage" && <MainPage />}
      {navOption === "Login" && <Login />}

      <Footer />
    </>
  );
};

export default WelcomePage;
