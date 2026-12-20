import Certifications from "./components/Certification/Certifications";
import Contact from "./components/contact/Contact";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Projects from "./components/projectss/Projects";
import Tecno from "./components/Tecno/Tecno";

const Home = () => {
  return (
    <>
      <Header />
      <Projects />
      <Tecno />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
