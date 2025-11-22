import { NextRequest, NextResponse } from "next/server";
import { unicfcpagApi } from "@/services/unicfcpagApi";
import { ICreateTransactionResponse } from "@/services/payments/CreateTransaction";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const order_id = searchParams.get("order_id");

    if (!order_id) {
      return NextResponse.json(
        { message: 'Parâmetro "order_id" é obrigatório.' },
        { status: 400 }
      );
    }

    const { data } = await unicfcpagApi.get<ICreateTransactionResponse>(
      `/transactions/findby/id?id=${order_id}`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(
            "uniteg:)sAA#z9e2#Z{jT9?KrN"
          ).toString("base64")}`,
        },
      }
    );

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: error?.response?.data || "Erro ao consultar transação" },
      { status: 400 }
    );
  }
}
