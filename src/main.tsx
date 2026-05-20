// import "./assets/index.css";
import ReactDOM from "react-dom/client";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Talent from "./pages/talents/[slug]";
import "@s/index.css";
import "@s/utils.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/karen-wazen"
        element={<Talent staticSlug="karen-wazen" />}
      />
      <Route path="/talents/:slug" element={<Talent />} />
    </Routes>
  </BrowserRouter>,
);
