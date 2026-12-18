// Papéis de quem entra no painel. "admin" e "equipe" gerenciam tudo;
// "revendedor" vê só a própria área.
export const PAPEIS = ["admin", "equipe", "revendedor"] as const;
export type Papel = (typeof PAPEIS)[number];

export function ehEquipe(role: string | null | undefined) {
  if (!role) return false;
  return role.split(",").some((r) => r.trim() === "admin" || r.trim() === "equipe");
}
