import { NextRequest, NextResponse } from "next/server";
import { unicfcpagApi } from "@/services/unicfcpagApi";
import { companyId } from "@/core/companyId";

export async function POST(req: NextRequest) {
  try {
    const { trans_id } = await req.json();

    if (!trans_id) {
      return NextResponse.json(
        { message: 'Parâmetro "trans_id" é obrigatório.' },
        { status: 400 }
      );
    }

    const { data } = await unicfcpagApi.post(
      `/threeDs/transaction/find`,
      {
        trans_id,
        company_id: companyId, // ID CFC
      },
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
      error?.response?.data || { message: "Erro ao verificar transação" },
      { status: 400 }
    );
  }
}
