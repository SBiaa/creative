import sanitizeHtml from "sanitize-html";
import { PREFIXO_IMAGEM } from "./blog-imagem";

// Só o que o editor produz. Imagens só do próprio blog; links abrem em nova aba.
export function limparHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ["p", "h2", "h3", "strong", "em", "u", "s", "a", "ul", "ol", "li", "blockquote", "br", "hr", "img", "code", "pre"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: [] },
    allowProtocolRelative: false,
    exclusiveFilter: (frame) => frame.tag === "img" && !String(frame.attribs.src ?? "").startsWith(PREFIXO_IMAGEM),
    transformTags: {
      a: (tag, attribs) => ({ tagName: "a", attribs: { href: attribs.href ?? "", target: "_blank", rel: "noopener noreferrer" } }),
    },
  })
    .replace(/(<p><\/p>\s*)+$/, "")
    .trim();
}
