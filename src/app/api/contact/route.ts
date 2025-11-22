import { NextRequest, NextResponse } from "next/server";
import { mailOptions, transporter } from "@/services/nodemailer";

interface RequestData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const CONTACT_FIELDS: Record<string, string> = {
  name: "Nome",
  email: "Email",
  phone: "Telefone",
  message: "Mensagem",
};

const generateEmailContent = (data: RequestData) => {
  const stringData = Object.entries(data).reduce(
    (str, [key, val]) => (str += `${CONTACT_FIELDS[key]}: \n${val} \n\n`),
    ""
  );

  const htmlData = Object.entries(data).reduce(
    (str, [key, val]) =>
      (str += `<h3 class="form-heading" align="left">${CONTACT_FIELDS[key]}</h3><p class="form-answer" align="left">${val}</p>`),
    ""
  );

  return {
    text: stringData,
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><style type="text/css">body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}table{border-collapse:collapse!important}body{margin:0!important;padding:0!important;width:100%!important}@media screen and (max-width:525px){.wrapper{width:100%!important;max-width:100%!important}.responsive-table{width:100%!important}.padding{padding:10px 5% 15px 5%!important}.section-padding{padding:0 15px 50px 15px!important}}.form-container{margin-bottom:24px;padding:20px;border:1px dashed #ccc}.form-heading{color:#2a2a2a;font-family:"Helvetica Neue","Helvetica","Arial",sans-serif;font-weight:400;text-align:left;line-height:20px;font-size:18px;margin:0 0 8px;padding:0}.form-answer{color:#2a2a2a;font-family:"Helvetica Neue","Helvetica","Arial",sans-serif;font-weight:300;text-align:left;line-height:20px;font-size:16px;margin:0 0 24px;padding:0}</style></head><body><table width="100%"><tr><td align="center" style="padding:10px 15px 30px 15px"><table style="max-width:500px;width:100%"><tr><td><h2>Nova mensagem do site</h2><div class="form-container">${htmlData}</div></td></tr></table></td></tr></table></body></html>`,
  };
};

export async function POST(req: NextRequest) {
  try {
    const data: RequestData = await req.json();

    if (!data.name || !data.email || !data.phone || !data.message) {
      return NextResponse.json(
        { message: "Todos os campos são obrigatórios" },
        { status: 400 }
      );
    }

    await transporter.sendMail({
      ...mailOptions,
      ...generateEmailContent(data),
      subject: "Nova mensagem do site do ST Assessoria em Transporte",
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
