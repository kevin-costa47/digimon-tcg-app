import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import { Suspense } from "react";

import Header from "./components/Header";

import Home from "./routes/Home";
import List from "./routes/List";
import Details from "./routes/Details";
import SignUp from "./routes/SignUp";

import "./utils/variables.scss";
import Profile from "./routes/Profile";

function App() {
  return (
    <Router>
      <Header />
      <Suspense fallback={<div>Loading...</div>} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list" element={<List />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
