// Link para conversar com um número no WhatsApp. Números brasileiros sem
// código do país ganham o 55.
export function linkWhatsPara(numero: string, texto?: string) {
  let digitos = numero.replace(/\D/g, "");
  if (digitos.length <= 11) digitos = `55${digitos}`;
  const q = texto ? `?text=${encodeURIComponent(texto)}` : "";
  return `https://wa.me/${digitos}${q}`;
}
