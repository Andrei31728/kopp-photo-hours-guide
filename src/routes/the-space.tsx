import { createFileRoute } from "@tanstack/react-router";
import { Experience, PageTitle, Photo, Visit } from "@/components/kopp/sections";
import { pageHead } from "@/lib/kopp";
export const Route = createFileRoute("/the-space")({
  head: () =>
    pageHead(
      "The Space — KOPP Specialty Coffee",
      "Explore KOPP’s welcoming rooms in a historic Cotroceni house, including a room inspired by the Romanian film Liceenii.",
    ),
  component: Space,
});
function Space() {
  return (
    <>
      <PageTitle
        label="THE SPACE"
        title="A HOUSE. MANY LITTLE WORLDS."
        copy="Beyond the quiet entrance: welcoming rooms, a little cinematic history, and space to make the day your own."
      />
      <Experience />
      <section className="section border-t border-border">
        <span className="eyebrow">ROOMS WITH CHARACTER</span>
        <div className="space-details">
          <div>
            <Photo label="The historic house" />
            <h3>A place to settle in.</h3>
            <p>
              Multiple indoor rooms make space for a quiet coffee, catching up with friends, or a
              change of scene during your working day.
            </p>
          </div>
          <div>
            <Photo label="The Liceenii room" number="03" />
            <h3>A little cinema, still living.</h3>
            <p>
              In the former home of Nicolae Corjos, a room inspired by Liceenii connects the café to
              the house’s own story.
            </p>
          </div>
        </div>
      </section>
      <Visit />
    </>
  );
}
