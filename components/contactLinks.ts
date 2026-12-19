import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconFileDownload,
  IconMail,
} from "@tabler/icons-react";
import type { ComponentType } from "react";
import { person } from "@/content/site";

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<{ size?: number; stroke?: number; "aria-hidden"?: boolean }>;
  external?: boolean;
  download?: boolean;
};

const social = Object.fromEntries(person.socials.map((s) => [s.label, s]));

// One list of ways to reach Daniel, shared by the footer and the menu.
export const contactLinks: ContactLink[] = [
  { label: "Email", value: person.email, href: `mailto:${person.email}`, Icon: IconMail },
  { label: "WhatsApp", value: person.whatsappDisplay, href: `https://wa.me/${person.whatsapp}`, Icon: IconBrandWhatsapp, external: true },
  { label: "GitHub", value: social.GitHub.handle, href: social.GitHub.href, Icon: IconBrandGithub, external: true },
  { label: "LinkedIn", value: social.LinkedIn.handle, href: social.LinkedIn.href, Icon: IconBrandLinkedin, external: true },
  { label: "Instagram", value: social.Instagram.handle, href: social.Instagram.href, Icon: IconBrandInstagram, external: true },
  { label: "CV", value: "Word document", href: person.cv, Icon: IconFileDownload, download: true },
];
