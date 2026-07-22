import { useEffect, useState } from "react";
import { applyTheme } from "bezel-ui";
import type { Car, FleetTag } from "./data";
import { SiteNav } from "./components/SiteNav";
import { Hero } from "./components/Hero";
import { FleetSection } from "./components/FleetSection";
import { HowItWorks } from "./components/HowItWorks";
import { WhyUs } from "./components/WhyUs";
import { ContactSection } from "./components/ContactSection";
import { SiteFooter } from "./components/SiteFooter";
import { BookingDrawer } from "./components/BookingDrawer";

function scrollToFleet() {
  document.getElementById("masini")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function App() {
  const [light, setLight] = useState(false);
  const [filter, setFilter] = useState<"toate" | FleetTag>("toate");
  const [bookingCar, setBookingCar] = useState<Car | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    applyTheme(light ? "light" : "dark");
  }, [light]);

  function reserve(car: Car) {
    setBookingCar(car);
    setBookingOpen(true);
  }

  function search(tag: "toate" | FleetTag) {
    setFilter(tag);
    scrollToFleet();
  }

  return (
    <>
      <SiteNav onReserve={scrollToFleet} />
      <main>
        <Hero onSearch={search} />
        <FleetSection filter={filter} onFilter={setFilter} onReserve={reserve} />
        <HowItWorks />
        <WhyUs />
        <ContactSection />
      </main>
      <SiteFooter light={light} onLightChange={setLight} />
      <BookingDrawer car={bookingCar} open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
