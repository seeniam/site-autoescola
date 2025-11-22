import { NextRequest, NextResponse } from "next/server";
import { unicfcpagApi } from "@/services/unicfcpagApi";
import { ICreateTransactionResponse } from "@/services/payments/CreateTransaction";
import { getCourses } from "@/lib/getCourses";
import { getServices } from "@/lib/getServices";
import {
  CursosDocumentDataCursosItem,
  ServicosDocumentDataServicosItem,
} from "prismicio-types";
import { companyId } from "@/core/companyId";
import { getSettings } from "@/lib/getSettings";
import { calculateInstallment } from "@/utils/calculateInstallment";

function timeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => reject(new Error("timeout")), ms);
    promise
      .then((res) => {
        clearTimeout(id);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(id);
        reject(err);
      });
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      installments,
      authorizer_id,
      course_code,
      cpf,
      client_name,
      email,
      card_expiry_date,
      card_security_code,
      card_number,
      card_name,
      mobile,
      phone,
      street,
      zipcode,
      number,
      neighborhood,
      city,
      state,
      external_authentication,
      additional_data,
    } = body;

    let installment_type = "3"; // 3 = parcelamento com juros da administradora do cartão 4 = parcelamento realizado pela loja e sem juros

    let item:
      | ServicosDocumentDataServicosItem
      | CursosDocumentDataCursosItem
      | null = null;

    try {
      const prismicCourses = await getCourses();
      const course = prismicCourses.cursos.find(
        (course) => course.codigo === course_code
      );
      if (course) item = course;
    } catch (err) {
      console.error(err);
    }

    if (!item) {
      try {
        const services = await getServices();
        const service = services.servicos.find(
          (service) => service.codigo === course_code
        );
        if (service) item = service;
      } catch (err) {
        console.error(err);
      }
    }

    if (course_code === "curso-de-teste") {
      item = {
        codigo: "curso-de-teste",
        nome: "Curso de teste",
        price: 0.1,
      } as any;
    }

    if (!item) {
      return NextResponse.json(
        { message: "Curso ou serviço não encontrado" },
        { status: 400 }
      );
    }

    const itemPrice = Number(item.price);
    const installment = Number(installments);

    let transactionPayload = {};
    //Caso o método de pagamento seja Pix, não é necessário enviar os dados do cartão
    if (authorizer_id === "440") {
      transactionPayload = {
        installment_type,
        installments,
        authorizer_id,
        amount: Math.round(itemPrice).toString(),
        company_id: companyId, // ID CFC
        cpf,
        client_name,
        email,
        mobile,
        phone,
        street,
        zipcode,
        number,
        neighborhood,
        city,
        state,
        external_authentication,
        additional_data,
      };
    }

    const settings = await getSettings();

    if (authorizer_id !== "440") {
      const boolInstallmentsFee = {
        1: settings.parcela_1,
        2: settings.parcela_2,
        3: settings.parcela_3,
        4: settings.parcela_4,
        5: settings.parcela_5,
        6: settings.parcela_6,
        7: settings.parcela_7,
        8: settings.parcela_8,
        9: settings.parcela_9,
        10: settings.parcela_10,
        11: settings.parcela_11,
        12: settings.parcela_12,
      };

      // Caso a parcela enviada esteja sem juros no Prismic, definimos o installment_type como 4
      if (
        boolInstallmentsFee[
          Number(installments) as keyof typeof boolInstallmentsFee
        ]
      ) {
        installment_type = "4";
      }

      //Configurações das parcelas

      const configParcelas = {
        visa_master_cabral: {
          credito_vista: (Number(settings.tx_credito_a_vista_vmc) || 0) / 100,
          parcelado_6x: (Number(settings.tx_parcelamento_vmc) || 0) / 100,
          parcelado_6x_mais:
            (Number(settings.tx_parcelamento_vmc_plus) || 0) / 100,
        },
        elo: {
          credito_vista: (Number(settings.tx_credito_a_vista_elo) || 0) / 100,
          parcelado_6x: (Number(settings.tx_parcelamento_elo) || 0) / 100,
          parcelado_6x_mais:
            (Number(settings.tx_parcelamento_elo_plus) || 0) / 100,
        },
        hipercard_amex: {
          credito_vista: (Number(settings.tx_credito_a_vista_ha) || 0) / 100,
          parcelado_6x: (Number(settings.tx_parcelamento_ha) || 0) / 100,
          parcelado_6x_mais:
            (Number(settings.tx_parcelamento_ha_plus) || 0) / 100,
        },
      };

      const resultado = calculateInstallment({
        amount: itemPrice,
        card_number: card_number,
        installments: installment,
        taxConfig: configParcelas,
        taxa_antecipacao: (Number(settings.taxa_de_antecipacao) || 0) / 100,
        boolInstallments: boolInstallmentsFee,
      });

      const finalValue = resultado.formattedFinalValue;

      transactionPayload = {
        installment_type,
        installments,
        authorizer_id,
        amount: finalValue,
        company_id: companyId, // ID CFC
        cpf,
        client_name,
        email,
        card_expiry_date,
        card_security_code,
        card_number,
        card_name,
        mobile,
        phone,
        street,
        zipcode,
        number,
        neighborhood,
        city,
        state,
        external_authentication,
        additional_data,
      };
    }

    console.log(transactionPayload);

    const response = await timeout(
      unicfcpagApi.post<ICreateTransactionResponse>(
        `payment`,
        transactionPayload,
        {
          headers: {
            Authorization: `Basic ${Buffer.from(
              "uniteg:)sAA#z9e2#Z{jT9?KrN"
            ).toString("base64")}`,
          },
        }
      ),
      10000 // timeout opcional
    );

    return NextResponse.json({ data: response.data }, { status: 200 });
  } catch (error: any) {
    console.error(error.response.data);

    if (error.message === "timeout") {
      return NextResponse.json(
        {
          message:
            "O pagamento está demorando mais do que o esperado. Por favor, tente novamente.",
        },
        { status: 504 }
      );
    }

    return NextResponse.json(
      error?.response?.data || { message: "Erro na transação" },
      { status: 400 }
    );
  }
}
