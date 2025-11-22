import { calculateInstallment } from "@/utils/calculateInstallment";
import { currencyFormater } from "@/utils/currencyFormater";
import { getMaxInstallmentWithoutInterest } from "@/utils/getMaxInstallmentsWithoutInterest";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";
import React from "react";

interface IProps {
  settings: Simplify<ConfiguracoesDoSiteDocumentData>;
  amount: number;
}

function getMaxTrueKey(obj: Record<number, boolean>): number {
  const keys = Object.entries(obj)
    .filter(([, v]) => v) // já é boolean
    .map(([k]) => Number(k));
  return keys.length ? Math.max(...keys) : 1;
}

export const TextInstallment = ({ settings, amount }: IProps) => {
  // **Valores como boolean, nunca undefined**
  const boolAcceptInstallments: Record<number, boolean> = {
    1: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_1x,
    2: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_2x,
    3: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_3x,
    4: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_4x,
    5: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_5x,
    6: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_6x,
    7: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_7x,
    8: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_8x,
    9: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_9x,
    10: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_10x,
    11: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_11x,
    12: !!settings.parcelar_em_quantas_vezes?.[0]?.aceitar_parcelamento_12x,
  };

  console.log(boolAcceptInstallments);

  const boolInstallmentsFee: Record<number, boolean> = {
    1: !!settings.parcela_1,
    2: !!settings.parcela_2,
    3: !!settings.parcela_3,
    4: !!settings.parcela_4,
    5: !!settings.parcela_5,
    6: !!settings.parcela_6,
    7: !!settings.parcela_7,
    8: !!settings.parcela_8,
    9: !!settings.parcela_9,
    10: !!settings.parcela_10,
    11: !!settings.parcela_11,
    12: !!settings.parcela_12,
  };

  const configParcelas = {
    visa_master_cabral: {
      credito_vista: (Number(settings.tx_credito_a_vista_vmc) || 0) / 100,
      parcelado_6x: (Number(settings.tx_parcelamento_vmc) || 0) / 100,
      parcelado_6x_mais: (Number(settings.tx_parcelamento_vmc_plus) || 0) / 100,
    },
    elo: {
      credito_vista: (Number(settings.tx_credito_a_vista_elo) || 0) / 100,
      parcelado_6x: (Number(settings.tx_parcelamento_elo) || 0) / 100,
      parcelado_6x_mais: (Number(settings.tx_parcelamento_elo_plus) || 0) / 100,
    },
    hipercard_amex: {
      credito_vista: (Number(settings.tx_credito_a_vista_ha) || 0) / 100,
      parcelado_6x: (Number(settings.tx_parcelamento_ha) || 0) / 100,
      parcelado_6x_mais: (Number(settings.tx_parcelamento_ha_plus) || 0) / 100,
    },
  };

  const maxAccepted = getMaxTrueKey(boolAcceptInstallments);

  // Agora o parâmetro é Record<number, boolean>, sem erro de type
  const maxNoInterest =
    getMaxInstallmentWithoutInterest(boolInstallmentsFee) || 1;

  const effectiveInstallments = Math.min(maxAccepted, maxNoInterest) || 1;

  console.log({ effectiveInstallments });
  const serviceValue =
    calculateInstallment({
      amount: amount || 0,
      boolInstallments: boolInstallmentsFee, // também Record<number, boolean>
      card_number: "5555555555555",
      installments: effectiveInstallments,
      taxConfig: configParcelas,
      taxa_antecipacao: (Number(settings.taxa_de_antecipacao) || 0) / 100,
    }).finalValue || 0;

  const finalDividedValue = serviceValue / effectiveInstallments;

  return (
    <p className="text-lg mt-3 font-semibold">
      ou até {effectiveInstallments}x {currencyFormater(finalDividedValue)} sem
      juros!
    </p>
  );
};
