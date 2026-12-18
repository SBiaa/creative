// Imagens do blog ficam no Blob privado e são servidas por /blog/imagem/…
export const PREFIXO_IMAGEM = "/blog/imagem/";
export const urlImagem = (pathname: string) => PREFIXO_IMAGEM + pathname.replace(/^blog\//, "");
export const pathnameDaUrl = (url: string) => (url.startsWith(PREFIXO_IMAGEM) ? "blog/" + url.slice(PREFIXO_IMAGEM.length) : null);
