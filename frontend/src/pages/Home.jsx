import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Features from "../components/Features";
import Architecture from "../components/Architecture";
import Workflow from "../components/Workflow";
import Stats from "../components/Stats";
import Team from "../components/Team";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import ScrollTop from "../components/ScrollTop";
import Loading from "../components/Loading";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About /> 
      <Features />
      <Architecture />
      <Workflow />
      <Stats />
      <Team />
      <Footer />
      <BackToTop />
      <ScrollTop />
      <Loading />
     
    </>
  );
}

export default Home;
// function Home() {
//   return (
//     <div className="bg-red-500 text-white text-5xl h-screen flex items-center justify-center">
//       Hello World
//     </div>
//   );
// }

// export default Home;