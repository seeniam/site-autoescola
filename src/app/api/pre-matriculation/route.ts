import { NextRequest, NextResponse } from "next/server";
import { unicfcApi } from "@/services/unicfcApi";
import { cfcCode } from "@/core/cfcCode";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      codigoCurso,
      nome,
      email,
      cpf,
      telefone,
      nascimento,
      cep,
      endereco,
      numero,
      complemento,
      bairro,
      cidade,
    } = body;

    const matriculationPayload = {
      aluno: {
        codigoCFC: cfcCode,
        codigoCurso,
        nome,
        email,
        cpf,
        telefone,
        nascimento,
        cep,
        endereco,
        numero,
        complemento,
        bairro,
        cidade,
      },
    };

    const { data } = await unicfcApi.post(
      "/api/matricula-inativa-aluno",
      matriculationPayload,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(
            process.env.UNI_BASIC_AUTH!,
            "utf-8"
          ).toString("base64")}`,
        },
      }
    );

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error(error);
    const responseError = error?.response?.data || {
      message: "Erro ao processar matrícula inativa",
    };
    return NextResponse.json(responseError, { status: 400 });
  }
}
