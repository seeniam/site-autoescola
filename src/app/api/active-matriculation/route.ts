import { NextRequest, NextResponse } from "next/server";
import { unicfcApi } from "@/services/unicfcApi";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const matriculationPayload = {
      matriculation_id: body.additional_data?.matriculation_id,
    };

    if (!matriculationPayload.matriculation_id) {
      return NextResponse.json(
        { message: "matriculation_id is required" },
        { status: 400 }
      );
    }

    const { data } = await unicfcApi.post(
      "/ativar-matricula-aluno",
      matriculationPayload,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(process.env.UNI_BASIC_AUTH!, "utf-8").toString("base64")}`,
        },
      }
    );

    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      error?.response?.data || { message: "Erro interno" },
      { status: 400 }
    );
  }
}
