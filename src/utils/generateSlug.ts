// utils/generateSlug.ts

/**
 * Gera um slug limpo e seguro para URL com base no título.
 * @param title Título do curso
 * @returns Slug formatado (ex: "curso-de-direcao-defensiva")
 */
export function generateSlug(title: string): string {
  if (typeof title !== "string") return String(title || "");
  return title
    .toLowerCase()
    .normalize("NFD") // Remove acentos
    ?.replace(/[\u0300-\u036f]/g, "") // Remove caracteres especiais dos acentos
    ?.replace(/[^a-z0-9\s-]/g, "") // Remove tudo que não for letra, número ou espaço
    .trim()
    ?.replace(/\s+/g, "-") // Substitui espaços por hífen
    ?.replace(/-+/g, "-"); // Remove múltiplos hífens
}
