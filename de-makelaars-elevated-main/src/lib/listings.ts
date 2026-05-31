import listing1 from "@/assets/listing-1.jpg";
import listing2 from "@/assets/listing-2.jpg";
import listing3 from "@/assets/listing-3.jpg";

export type Listing = {
  id: string;
  title: string;
  address: string;
  city: string;
  price: number;
  beds: number;
  baths: number;
  area: number;
  status: "Te koop" | "Nieuw" | "Verkocht";
  image: string;
};

export const listings: Listing[] = [
  { id: "1", title: "Herenhuis aan de Singel", address: "Kennemersingel 24", city: "Alkmaar", price: 895000, beds: 5, baths: 2, area: 198, status: "Nieuw", image: listing1 },
  { id: "2", title: "Lichte stadswoning",       address: "Bergerweg 87",      city: "Alkmaar", price: 575000, beds: 3, baths: 1, area: 124, status: "Te koop", image: listing2 },
  { id: "3", title: "Karakteristiek grachtenpand", address: "Verdronkenoord 3", city: "Alkmaar", price: 1250000, beds: 6, baths: 3, area: 245, status: "Te koop", image: listing3 },
  { id: "4", title: "Modern familiehuis",       address: "Westerweg 156",     city: "Heiloo",  price: 745000, beds: 4, baths: 2, area: 165, status: "Te koop", image: listing1 },
  { id: "5", title: "Penthouse met dakterras",  address: "Paardenmarkt 9",    city: "Alkmaar", price: 985000, beds: 3, baths: 2, area: 142, status: "Nieuw", image: listing2 },
  { id: "6", title: "Klassieke villa",          address: "Geestersingel 41",  city: "Alkmaar", price: 1450000, beds: 6, baths: 3, area: 312, status: "Te koop", image: listing3 },
];

export const fmtPrice = (n: number) =>
  new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
