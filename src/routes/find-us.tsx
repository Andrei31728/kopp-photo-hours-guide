import { createFileRoute } from "@tanstack/react-router";
import { PageTitle, Visit } from "@/components/kopp/sections";
import { pageHead } from "@/lib/kopp";
export const Route = createFileRoute("/find-us")({
  head: () =>
    pageHead(
      "Find Us — KOPP Specialty Coffee, Cotroceni",
      "Visit KOPP at Strada Doctor Joseph Lister 12, Sector 5, Bucharest. Find directions, contact details and the café’s location.",
    ),
  component: FindUs,
});
function FindUs() {
  return (
    <>
      <PageTitle
        label="FIND US"
        title="COME FOR A COFFEE. STAY FOR A WHILE."
        copy="Find us on a quiet street in Cotroceni. We’ll be here for the good conversations and the slower moments."
      />
      <Visit />
    </>
  );
}
