export function convertObjectToBase64(obj: Record<string, unknown>): string {
  try {
    // Converte o objeto em uma string JSON
    const jsonString = JSON.stringify(obj);

    // Codifica a string JSON em Base64
    const base64String = Buffer.from(jsonString).toString("base64");

    // Remove os caracteres de padding '=' no final da string Base64
    const base64WithoutPadding = base64String?.replace(/=+$/, "");
    return base64WithoutPadding;
  } catch (error) {
    console.error("Erro ao codificar o objeto em Base64:", error);
    throw error;
  }
}
