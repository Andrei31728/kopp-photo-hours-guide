import { createFileRoute } from "@tanstack/react-router";
import { CoffeeStory, Experience, Hero, Reviews, Story, Visit } from "@/components/kopp/sections";
import { pageHead } from "@/lib/kopp";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "KOPP Specialty Coffee — Bucharest",
      "A little corner of Cotroceni, made for specialty coffee and slower moments. Visit KOPP at Strada Doctor Joseph Lister 12, Bucharest.",
    ),
  component: Home,
});
function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <CoffeeStory />
      <Story />
      <Reviews />
      <Visit />
    </>
  );
}
