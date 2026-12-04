import { createFileRoute } from "@tanstack/react-router";
import { CoffeeStory, MenuExperience, PageTitle, Visit } from "@/components/kopp/sections";
import { pageHead } from "@/lib/kopp";
export const Route = createFileRoute("/coffee-food")({
  head: () =>
    pageHead(
      "Coffee & Food — KOPP Specialty Coffee",
      "Discover specialty coffee from Bugan Coffee Lab at KOPP in Cotroceni. Contact the café for its current drinks, pastries and dessert selection.",
    ),
  component: CoffeeFood,
});
function CoffeeFood() {
  return (
    <>
      <PageTitle
        label="COFFEE & FOOD"
        title="GOOD COFFEE. GOOD THINGS. GOOD COMPANY."
        copy="For your first cup of the day, your afternoon pause, and the conversations that go a little longer."
      />
      <MenuExperience />
      <CoffeeStory />
      <Visit />
    </>
  );
}
