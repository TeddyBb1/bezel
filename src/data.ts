/**
 * NG Rent — fleet and site content.
 * Prices and specs mirror the public offer on ngrent.ro.
 * This is a demo rebuild of that site on the Bezel design system.
 */

export type CarShape = "sedan" | "hatch" | "micro" | "scooter";
export type FleetTag = "hibrid" | "economic" | "rideshare" | "scuter";

export interface Car {
  id: string;
  make: string;
  model: string;
  years: string;
  shape: CarShape;
  transmission: string;
  fuel: string;
  seats: number;
  pricePerDay: number;
  /** true when the car is on the lot right now. */
  available: boolean;
  tags: FleetTag[];
  note: string;
}

export const CONTACT = {
  phone: "+40 750 270 070",
  phoneHref: "tel:+40750270070",
  email: "contact@ngrent.ro",
  whatsappHref: "https://wa.me/40750270070",
  hours: "Luni–Duminică · 08:00–20:00",
} as const;

export const FLEET: Car[] = [
  {
    id: "toyota-auris",
    make: "Toyota",
    model: "Auris",
    years: "2014–2017",
    shape: "hatch",
    transmission: "Automată",
    fuel: "Hibrid",
    seats: 5,
    pricePerDay: 90,
    available: true,
    tags: ["hibrid", "rideshare"],
    note: "Consum mic în oraș — favorita șoferilor de Uber și Bolt.",
  },
  {
    id: "toyota-prius",
    make: "Toyota",
    model: "Prius",
    years: "2016–2017",
    shape: "sedan",
    transmission: "Automată",
    fuel: "Hibrid",
    seats: 5,
    pricePerDay: 100,
    available: true,
    tags: ["hibrid", "rideshare"],
    note: "Referința pe consum. Kilometri mulți, costuri mici.",
  },
  {
    id: "toyota-corolla",
    make: "Toyota",
    model: "Corolla",
    years: "2019",
    shape: "sedan",
    transmission: "Automată",
    fuel: "Benzină",
    seats: 5,
    pricePerDay: 100,
    available: true,
    tags: ["rideshare"],
    note: "Cea mai nouă din flotă. Confort pentru curse lungi.",
  },
  {
    id: "dacia-logan",
    make: "Dacia",
    model: "Logan",
    years: "2017",
    shape: "sedan",
    transmission: "Manuală",
    fuel: "Benzină",
    seats: 5,
    pricePerDay: 55,
    available: true,
    tags: ["economic", "rideshare"],
    note: "Portbagaj generos, întreținere ieftină, fiabilă.",
  },
  {
    id: "chevrolet-aveo",
    make: "Chevrolet",
    model: "Aveo",
    years: "2007",
    shape: "hatch",
    transmission: "Manuală",
    fuel: "Benzină",
    seats: 5,
    pricePerDay: 45,
    available: true,
    tags: ["economic"],
    note: "Compactă și agilă pentru traficul de oraș.",
  },
  {
    id: "chevrolet-spark",
    make: "Chevrolet",
    model: "Spark",
    years: "2007",
    shape: "hatch",
    transmission: "Manuală",
    fuel: "Benzină",
    seats: 4,
    pricePerDay: 45,
    available: false,
    tags: ["economic"],
    note: "Cea mai mică rază de virare din flotă.",
  },
  {
    id: "smart-fortwo",
    make: "Smart",
    model: "Fortwo",
    years: "2004",
    shape: "micro",
    transmission: "Automată",
    fuel: "Benzină",
    seats: 2,
    pricePerDay: 50,
    available: true,
    tags: ["economic"],
    note: "Parchezi oriunde. Ideală pentru centru.",
  },
  {
    id: "la-souris-scooter",
    make: "La Souris",
    model: "Scuter 50cc",
    years: "2016",
    shape: "scooter",
    transmission: "Automată",
    fuel: "Benzină",
    seats: 2,
    pricePerDay: 35,
    available: true,
    tags: ["scuter", "economic"],
    note: "Livrări și deplasări scurte, fără griji de parcare.",
  },
];

export interface FilterOption {
  id: "toate" | FleetTag;
  label: string;
}

export const FLEET_FILTERS: FilterOption[] = [
  { id: "toate", label: "Toate" },
  { id: "hibrid", label: "Hibrid" },
  { id: "rideshare", label: "Rideshare" },
  { id: "economic", label: "Economic" },
  { id: "scuter", label: "Scuter" },
];

export interface Step {
  n: string;
  title: string;
  body: string;
}

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Alegi mașina",
    body: "Vezi flota disponibilă, filtrezi după consum sau buget și alegi modelul potrivit pentru tine.",
  },
  {
    n: "02",
    title: "Stabilim perioada",
    body: "Setezi intervalul și condițiile. Îți spunem din start prețul total — fără costuri ascunse.",
  },
  {
    n: "03",
    title: "Semnezi și pleci",
    body: "Contract și asigurare incluse. Predare rapidă, asistență permanentă pe tot parcursul închirierii.",
  },
];

export interface Feature {
  icon: "shield" | "fuel" | "clock" | "receipt" | "wheel" | "phone";
  title: string;
  body: string;
}

export const FEATURES: Feature[] = [
  { icon: "shield", title: "Contract & asigurare incluse", body: "Fiecare închiriere vine cu contract clar și asigurare. Nimic de citit între rânduri." },
  { icon: "fuel", title: "Consum mic", body: "Flotă selectată pentru economie: hibride Toyota și modele ușoare, ieftine de rulat." },
  { icon: "receipt", title: "Fără costuri ascunse", body: "Prețul pe care îl vezi este prețul pe care îl plătești. Transparent, de la prima discuție." },
  { icon: "phone", title: "Asistență permanentă", body: "Suntem la un telefon distanță pe tot parcursul închirierii, inclusiv în weekend." },
  { icon: "wheel", title: "Pentru Uber & Bolt", body: "Mașini pregătite pentru rideshare, cu documentele și dotările de care ai nevoie." },
  { icon: "clock", title: "Predare rapidă", body: "Rezolvi totul în aceeași zi. Alegi, semnezi, pleci — fără birocrație inutilă." },
];
