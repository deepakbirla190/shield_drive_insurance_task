import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import HeroSection from "@/components/Home/HeroSection";
import TestimonialsSection from "@/components/Home/TestimonialsSection";
import QuoteForm from "@/components/QuoteForm";

const trustSignals = [
  {
    label: "Licensed in all 50 states",
    detail: "Fully compliant, every market",
  },
  { label: "Average savings of $547/yr", detail: "vs. previous carrier" },
  { label: "4.8/5 from 12,000+ drivers", detail: "Verified customer reviews" },
];

const testimonials = [
  {
    quote:
      "Switched carriers in one afternoon and my premium dropped noticeably. The quote matched what I actually paid.",
    name: "M. Alvarez",
    location: "Austin, TX",
  },
  {
    quote:
      "The whole process took under two minutes. No spam calls, just one straightforward follow-up.",
    name: "J. Whitfield",
    location: "Columbus, OH",
  },
  {
    quote:
      "I compared four quotes and ShieldDrive's was the clearest about what was actually covered.",
    name: "R. Nguyen",
    location: "Sacramento, CA",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <HeroSection trustSignals={trustSignals} />
      <TestimonialsSection testimonials={testimonials} />
      <Footer />
    </main>
  );
}
