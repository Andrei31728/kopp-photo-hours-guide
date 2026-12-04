export const business = {
  name: "KOPP Specialty Coffee",
  address: "Strada Doctor Joseph Lister 12",
  city: "Sector 5, Bucharest, Romania",
  phone: "+40 767 905 126",
  telephone: "tel:+40767905126",
  email: "adinaracea.kopp@gmail.com",
  instagram: "https://www.instagram.com/kopp.specialty.coffee/",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Kopp+Specialty+Coffee+Strada+Doctor+Joseph+Lister+12+Bucharest",
  reviews: "https://www.google.com/maps/place/?q=place_id:ChIJCeG-Bsz_sUARVAql1m1OWbo",
  map: "https://maps.google.com/maps?q=Kopp%20Specialty%20Coffee%20Strada%20Doctor%20Joseph%20Lister%2012%20Bucharest&t=&z=16&ie=UTF8&iwloc=&output=embed",
};
export const historySource =
  "https://www.radioromaniacultural.ro/sectiuni-articole/teatru-si-film/kopp-noua-cafenea-din-cotroceni-inspirata-de-filmul-liceenii-de-nicolae-corjos-id47331.html";
export const openingHours = [
  { day: "Monday", open: "07:00", close: "18:00" },
  { day: "Tuesday", open: "07:00", close: "18:00" },
  { day: "Wednesday", open: "07:00", close: "18:00" },
  { day: "Thursday", open: "07:00", close: "18:00" },
  { day: "Friday", open: "07:00", close: "20:00" },
  { day: "Saturday", open: "08:00", close: "20:00" },
  { day: "Sunday", open: "08:00", close: "18:00" },
] as const;
export const navigation = [
  { to: "/", label: "Home" },
  { to: "/the-space", label: "The Space" },
  { to: "/coffee-food", label: "Coffee & Food" },
  { to: "/our-story", label: "Our Story" },
  { to: "/find-us", label: "Find Us" },
] as const;
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
