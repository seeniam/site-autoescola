type Bandeira = "visa_master_cabral" | "elo" | "hipercard_amex";

interface TaxConfig {
  visa_master_cabral: {
    credito_vista: number;
    parcelado_6x: number;
    parcelado_6x_mais: number;
  };
  elo: {
    credito_vista: number;
    parcelado_6x: number;
    parcelado_6x_mais: number;
  };
  hipercard_amex: {
    credito_vista: number;
    parcelado_6x: number;
    parcelado_6x_mais: number;
  };
}

interface CalculoParcelasInput {
  card_number: string;
  amount: number;
  installments: number;
  taxConfig: TaxConfig;
  taxa_antecipacao?: number;
  boolInstallments: Record<number, boolean>; // Parcelas sem juros
}

interface CalculoParcelasOutput {
  finalValue: number;
  formattedFinalValue: string;
}

export function calculateInstallment(
  input: CalculoParcelasInput
): CalculoParcelasOutput {
  const {
    card_number,
    amount,
    installments,
    taxConfig,
    taxa_antecipacao,
    boolInstallments,
  } = input;

  const taxaAntecipacao = taxa_antecipacao || 0;

  // Verificar se a parcela atual está marcada como "sem juros"
  const isParcelaSemJuros = boolInstallments[installments] === true;

  if (isParcelaSemJuros) {
    const formatted = Math.round(amount * 100).toString();
    return {
      finalValue: parseFloat(amount.toFixed(2)),
      formattedFinalValue: formatted,
    };
  }

  // Determinar a bandeira pela primeira posição do número do cartão
  let bandeira: Bandeira;
  const prefixo = card_number[0];

  if (["4", "5"].includes(prefixo)) {
    bandeira = "visa_master_cabral";
  } else if (prefixo === "6") {
    bandeira = "hipercard_amex";
  } else {
    bandeira = "elo";
  }

  // Determinar o tipo de transação
  let transacao: keyof (typeof taxConfig)[Bandeira];
  if (installments === 1) {
    transacao = "credito_vista";
  } else if (installments <= 6) {
    transacao = "parcelado_6x";
  } else {
    transacao = "parcelado_6x_mais";
  }

  // Calcular taxa MDR
  const taxaMDR = taxConfig[bandeira][transacao];

  // Valor bruto sem taxa MDR
  const valorBruto = amount / (1 - taxaMDR);

  // Aplicar taxa de antecipação como juros compostos
  const fatorAntecipacao = Math.pow(1 + taxaAntecipacao, installments);

  const valorFinal = valorBruto * fatorAntecipacao;

  const formattedFinalValue = Math.round(valorFinal * 100).toString();

  return {
    finalValue: parseFloat(valorFinal.toFixed(2)),
    formattedFinalValue,
  };
}
