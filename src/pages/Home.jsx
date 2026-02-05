import About from "../Components/About";
import Contact from "../Components/Contact";
import Hero from "../Components/Hero";
import Projects from "../Components/Projects";
import Skills from "../Components/Skills";

const Home = () => {
  return (
    <>
    
    <section id="home"><Hero /></section>
    <section id="methodology"><About /></section> 
    <section id="stack"><Skills /></section>
    <section id="works"><Projects /></section>
    <section id="contact"><Contact /></section>
      
    </>
  );
};

export default Home;
