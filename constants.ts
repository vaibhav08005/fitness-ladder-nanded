import { Discipline, NavItem } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: "ABOUT", href: "#manifesto" },
  { label: "FACILITIES", href: "#disciplines" },
  { label: "LOCATION", href: "#locations" },
  { label: "JOIN US", href: "#locations" }, // Redirect to location as joining often happens on site
];

export const DISCIPLINES: Discipline[] = [
  {
    id: "01",
    title: "THE POOL",
    description: "In-built premium swimming pool for cardio and recovery.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "CYBEX",
    description: "State-of-the-art CYBEX machines for champion-level training.",
    image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "CROSSFIT",
    description: "High-intensity functional fitness to push your limits.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "YOGA",
    description: "Power Yoga and Aerobics for flexibility and balance.",
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "05",
    title: "CARDIO",
    description: "TRUE FITNESS treadmills and ellipticals for endurance.",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2069&auto=format&fit=crop"
  }
];