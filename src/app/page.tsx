import {
  Benefits,
  FinalCta,
  Footer,
  Hero,
  HowItWorks,
  Navbar,
  Problems,
} from "@/components/LandingSections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Problems />
        <Benefits />
        <HowItWorks />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
