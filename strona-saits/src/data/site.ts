export interface NavItem {
  label: string;
  href: string;
}

export type SocialId =
  "facebook" | "instagram" | "discord" | "linkedin" | "github";

export interface SocialLink {
  id: SocialId;
  name: string;
  href: string;
  primary: boolean;
}

const DISCORD_URL = "https://discord.gg/TWOJ_KOD";

export const siteConfig = {
  name: "SAITS",
  fullName: "Koło Naukowe SAITS",
  description:
    "Studenckie koło naukowe z cyberbezpieczeństwa — CTF-y, warsztaty, olimpiada KeepITSecure i konferencja SAITS.",
  email: "kontakt@twojakolo.edu.pl",
  university: "Nazwa Uczelni / Wydziału",
  discordUrl: DISCORD_URL,
  nav: [
    { label: "O nas", href: "/#o-nas" },
    { label: "Działalność", href: "/#dzialalnosc" },
    { label: "Wydarzenia", href: "/#wydarzenia" },
    { label: "Aktualności", href: "/aktualnosci" },
    { label: "Kontakt", href: "/#kontakt" },
  ] satisfies NavItem[],
  socials: [
    {
      id: "facebook",
      name: "Facebook",
      href: "https://facebook.com/TWOJ_PROFIL",
      primary: true,
    },
    {
      id: "instagram",
      name: "Instagram",
      href: "https://instagram.com/TWOJ_PROFIL",
      primary: true,
    },
    { id: "discord", name: "Discord", href: DISCORD_URL, primary: true },
    {
      id: "linkedin",
      name: "LinkedIn",
      href: "https://linkedin.com/company/TWOJ_PROFIL",
      primary: false,
    },
    {
      id: "github",
      name: "GitHub",
      href: "https://github.com/TWOJ_PROFIL",
      primary: false,
    },
  ] satisfies SocialLink[],
};
