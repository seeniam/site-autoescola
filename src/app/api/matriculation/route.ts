import { NextRequest, NextResponse } from "next/server";
import { unicfcApi } from "@/services/unicfcApi";

export async function POST(req: NextRequest) {
  try {
    const { matriculation_id } = await req.json();

    if (!matriculation_id) {
      return NextResponse.json(
        { message: 'O campo "matriculation_id" é obrigatório.' },
        { status: 400 }
      );
    }

    const payload = {
      matriculation_id: Number(matriculation_id),
    };

    const { data } = await unicfcApi.post(
      "/api/ativar-matricula-aluno",
      payload,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(
            process.env.UNI_BASIC_AUTH!,
            "utf-8"
          ).toString("base64")}`,
        },
      }
    );

    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      { message: error?.response?.data || "Erro ao ativar matrícula" },
      { status: 400 }
    );
  }
}
