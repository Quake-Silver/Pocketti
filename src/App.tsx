import { MotionConfig } from "framer-motion";
import Action from "./components/Action";
import Documentation from "./components/Documentation";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
// Quote section hidden for now; restore by uncommenting this import and <InfoChat /> below
// import InfoChat from "./components/InfoChat";
import MoreReason from "./components/MoreReason";
import Navbar from "./components/Navbar";
import Reason from "./components/Reason";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <Hero />
      {/* <InfoChat /> */}
      <Reason />
      <MoreReason />
      <Documentation />
      <Testimonials />
      <FAQ />
      <Action />
      <div className="wrap px-5 lg:px-14 xl:px-[100px]">
        <hr className="border-[#EDEDED]" />
      </div>
      <Footer />
    </MotionConfig>
  );
}

export default App;
