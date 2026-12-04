import { createFileRoute } from "@tanstack/react-router";
import { PageTitle, Reviews, Story, Visit } from "@/components/kopp/sections";
import { pageHead } from "@/lib/kopp";
export const Route = createFileRoute("/our-story")({
  head: () =>
    pageHead(
      "Our Story — KOPP Specialty Coffee",
      "Meet KOPP, a Cotroceni coffee shop in the former home of film director Nicolae Corjos, with a room inspired by Liceenii.",
    ),
  component: OurStory,
});
function OurStory() {
  return (
    <>
      <PageTitle
        label="OUR STORY"
        title="OLD STORIES. NEW EVERYDAY MOMENTS."
        copy="A historic house, an independent coffee shop, and the people who make it feel like a place of their own."
      />
      <Story full />
      <Reviews />
      <Visit />
    </>
  );
}
