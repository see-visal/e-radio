/** Sample recipients and destinations shown by the local share sheet. */
export interface ShareContact {
  id: string;
  name: string;
  initials: string;
  avatar: [string, string];
}

export interface ShareDestination {
  id: string;
  label: string;
  initial: string;
  tint: string;
}

export const shareContacts: ShareContact[] = [
  { id: "david-lin", name: "David Lin", initials: "DL", avatar: ["#312e81", "#8b5cf6"] },
  { id: "sokha-chea", name: "Sokha Chea", initials: "SC", avatar: ["#0f766e", "#2dd4bf"] },
  { id: "maria-kim", name: "Maria Kim", initials: "MK", avatar: ["#be185d", "#f9a8d4"] },
  { id: "james-wu", name: "James Wu", initials: "JW", avatar: ["#1d4ed8", "#60a5fa"] },
  { id: "nita-lee", name: "Nita Lee", initials: "NL", avatar: ["#b45309", "#fbbf24"] },
];

export const shareDestinations: ShareDestination[] = [
  { id: "telegram", label: "Telegram", tint: "#229ED9", initial: "T" },
  { id: "instagram", label: "Instagram", tint: "#E1306C", initial: "I" },
  { id: "messenger", label: "Messenger", tint: "#0084FF", initial: "M" },
  { id: "stories", label: "Stories", tint: "#C13584", initial: "S" },
  { id: "facebook", label: "Facebook", tint: "#1877F2", initial: "F" },
  { id: "x", label: "X", tint: "#111827", initial: "X" },
];
