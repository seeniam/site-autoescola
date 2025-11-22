export function getCardFlag(cardNumber: string) {
  // Remove qualquer espaço ou hífen da string do número do cartão
  cardNumber = cardNumber?.replace(/\D/g, "");

  // Checar o prefixo do número do cartão
  if (/^4[0-9]{0,}/.test(cardNumber)) {
    return "VISA";
  } else if (/^5[1-5][0-9]{0,}/.test(cardNumber)) {
    return "MASTERCARD";
  } else if (/^3[47][0-9]{0,}/.test(cardNumber)) {
    return "AMERICAN EXPRESS";
  } else if (/^6(?:011|5[0-9]{2})[0-9]{0,}/.test(cardNumber)) {
    return "DISCOVER";
  } else if (/^3(?:0[0-5]|[68][0-9])[0-9]{0,}/.test(cardNumber)) {
    return "DINERS CLUB";
  } else if (/^35[0-9]{0,}/.test(cardNumber)) {
    return "JCB";
  } else if (/^2[2-7][0-9]{0,}/.test(cardNumber)) {
    return "MASTERCARD"; // Para novos BINs do Mastercard que começam com 22-27
  } else {
    return "VISA";
  }
}
