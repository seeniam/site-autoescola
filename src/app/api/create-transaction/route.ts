import { NextRequest, NextResponse } from "next/server";
import { unicfcpagApi } from "@/services/unicfcpagApi";
import { ICreateTransactionResponse } from "@/services/payments/CreateTransaction";
import { companyId } from "@/core/companyId";

interface CreateTransactionEntry {
  installments: string;
  installment_type: string;
  authorizer_id?: string;
  amount: string;
  company_id: number;
  cpf: string;
  client_name: string;
  email?: string;
  payment_js?: boolean;
  authenticate?: string;
  additional_data?: any;
}

export async function POST(req: NextRequest) {
  try {
    const {
      installment_type,
      installments,
      authorizer_id,
      amount,
      cpf,
      client_name,
      email,
      payment_js,
      authenticate,
      additional_data,
    } = await req.json();

    const transactionPayload: CreateTransactionEntry = {
      installment_type,
      installments,
      authorizer_id,
      amount,
      company_id: companyId, // ID CFC
      cpf,
      client_name,
      email,
      payment_js,
      authenticate,
      additional_data,
    };

    const { data } = await unicfcpagApi.post<ICreateTransactionResponse>(
      `/payment/transaction`,
      transactionPayload,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(
            "uniteg:)sAA#z9e2#Z{jT9?KrN"
          ).toString("base64")}`,
        },
      }
    );

    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      error?.response?.data || { message: "Erro ao criar transação" },
      { status: 400 }
    );
  }
}
