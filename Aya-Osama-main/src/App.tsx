import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./Home";
import ProjectDetails from "./components/projectss/ProjectDetails";
import DetailsPage from "./components/Header/DetailsPage/DetailsPage";
import Allprojects from "./components/projectss/Allprojects";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<DetailsPage />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/allprojects" element={<Allprojects />} />
       
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;
