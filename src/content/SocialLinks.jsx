"use client";
import ContentIcon from "./ContentIcon";
import { usePortfolio } from "./PortfolioProvider";

export default function SocialLinks() {
  const { settings } = usePortfolio();
  return settings.socials.map((social) => (
    <a key={social._key || social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
      <ContentIcon name={social.icon} className="text-yellow-200 hover:scale-110 transition-all" size={30} />
    </a>
  ));
}
