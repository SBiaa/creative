// Validação do cadastro de revendedor(a), usada no navegador (antes de abrir o
// WhatsApp) e no servidor (antes de gravar). Devolve a mensagem de erro, ou
// null quando está tudo certo.
export function validarCadastro(campos: { nome: string; whatsapp: string; cidade: string; email: string }) {
  const digitos = campos.whatsapp.replace(/\D/g, "");
  if (!campos.nome || !campos.cidade) return "Preencha nome e cidade.";
  if (digitos.length < 10 || digitos.length > 13) return "Confira o WhatsApp: escreva com DDD, ex.: (11) 90000-0000.";
  if (campos.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campos.email)) return "Esse e-mail parece incompleto.";
  return null;
}

export function camposDoCadastro(data: FormData) {
  const ler = (nome: string, max: number) => String(data.get(nome) ?? "").trim().slice(0, max);
  return {
    nome: ler("nome", 120),
    whatsapp: ler("whatsapp", 30),
    cidade: ler("cidade", 120),
    email: ler("email", 200).toLowerCase(),
  };
}

export function mensagemWhatsCadastro(c: { nome: string; whatsapp: string; cidade: string }) {
  return (
    `Oi! Quero ser revendedor(a) da !Creative e receber o catálogo do mês.\n\n` +
    `Nome: ${c.nome}\nWhatsApp: ${c.whatsapp}\nCidade: ${c.cidade}`
  );
}
