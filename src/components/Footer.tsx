import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Logo />
        <div className="footer__links">
          <a href={`https://instagram.com/${site.instagramHandle}`}>
            @{site.instagramHandle}
          </a>
          <a href={whatsappLink()}>{site.phoneLabel}</a>
        </div>
      </div>
    </footer>
  );
}
