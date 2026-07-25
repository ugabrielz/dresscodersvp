import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Wedding from "@/components/sections/Wedding";
import Countdown from "@/components/sections/Countdown/Countdown";
import Gallery from "@/components/sections/Gallery/Gallery";
import DressCode from "@/components/sections/DressCode/DressCode";
import RSVP from "@/components/sections/RSVP/RSVP";
import Gifts from "@/components/sections/Gifts/Gifts";
import Footer from "@/components/sections/Footer/Footer";
export default function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <Wedding />
      <Countdown />
      <Gallery />
      <DressCode />
      <RSVP />
      <Gifts />
      <Footer />
    </main>
  );
}