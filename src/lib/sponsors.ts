import stJoseph from '#lib/assets/st-joseph-hospital-logo.svg';
import fleetFeet from '#lib/assets/FF_Logo_Nashua_Color.png';
import colbyMartel from '#lib/assets/colby_martel_youtube.png';
import chewies from '#lib/assets/Chewies_Playland_LLC.png';
import joesStateFarm from '#lib/assets/state_farm_joe_roberts_agency.jpg';
import ridof from '#lib/assets/Ridof.jpg';
import mcCartyElectricSolutions from '#lib/assets/McCarty_Electric_Solutions.png';
import perezWrestlingRoom from '#lib/assets/PEREZ_WRESTLING_ROOM.png';
import centerForDentalExcellence from '#lib/assets/CENTER_FOR_DENTAL_EXCELLENCE.jpg';

export type Sponsor = {
  name: string;
  href: string;
  logo: string;
  /**
   * Width ÷ height of the logo's visible artwork (ignoring blank margins). The grid uses it to
   * give every logo about the same visual area, so square logos aren't dwarfed by wide ones.
   */
  aspect?: number;
  /** Extra CSS for logos that need help on a white tile. */
  style?: string;
  /** The race's presenting sponsor ("presented by"), featured above the rest. */
  presenting?: boolean;
};

export const sponsorYear = 2026;

export const sponsors: Sponsor[] = [
  {
    name: 'St. Joseph Hospital',
    href: 'https://stjosephhospital.com/',
    logo: stJoseph,
    presenting: true
  },
  {
    name: 'Center for Dental Excellence',
    href: 'https://nashuadental.com/',
    logo: centerForDentalExcellence,
    aspect: 2.6
  },
  {
    name: "Chewie's Playland",
    href: 'https://www.chewiesplayland.com/',
    logo: chewies,
    aspect: 1.9
  },
  {
    name: 'Colby Martel on YouTube',
    href: 'https://www.youtube.com/@colbymartel',
    logo: colbyMartel,
    aspect: 3.5
  },
  {
    name: 'Fleet Feet Nashua',
    href: 'https://www.fleetfeet.com/s/nashua/',
    logo: fleetFeet,
    aspect: 3.2
  },
  {
    name: 'Joe Roberts Agency, State Farm',
    href: 'https://joerobertsinsurance.com/',
    logo: joesStateFarm,
    aspect: 1
  },
  {
    name: 'McCarty Electric Solutions',
    href: 'https://www.mccartyelectricsolutions.com/',
    logo: mcCartyElectricSolutions,
    aspect: 2
  },
  {
    name: 'Perez Wrestling Room',
    href: 'https://www.instagram.com/perezwrestlingroom/',
    logo: perezWrestlingRoom,
    aspect: 1
  },
  { name: 'RIDOF Junk Removal', href: 'https://www.ridofjunkremoval.com/', logo: ridof, aspect: 2 }
];

/**
 * Display width (px) for a logo so every logo covers about the same area: square logos end up
 * taller, wide ones wider. `area` is the shared size in px²; logos without an aspect count as 2:1.
 */
export const logoWidth = (s: Sponsor, area: number) =>
  Math.round(Math.sqrt(area * (s.aspect ?? 2)));

export const presentingSponsor = sponsors.find((s) => s.presenting);
export const supportingSponsors = sponsors.filter((s) => !s.presenting);
