import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Bot1 from "./chatbot/bot1";
import Bot2 from "./chatbot/bot2";
import "./index.css";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/bot1" element={<Bot1 />} />
        <Route path="/bot2" element={<Bot2 />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
