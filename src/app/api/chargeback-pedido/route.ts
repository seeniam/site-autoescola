import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const payload = {
      reference_id: body.data?.id,
      status: "chargedback",
    };

    if (!payload.reference_id) {
      return NextResponse.json(
        { message: "reference_id is required" },
        { status: 400 }
      );
    }

    const { data } = await axios.post(
      `${process.env.UNICFC_API_URL}/api/atualizar-pedido`,
      payload,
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
      { message: error?.response?.data || "Erro interno" },
      { status: 400 }
    );
  }
}
