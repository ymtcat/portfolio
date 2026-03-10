import LoadingScreen from "@/components/LoadingScreen";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      <LoadingScreen />
      <Navigation />
      <main className="w-full">
        <Hero />
        <Works />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
