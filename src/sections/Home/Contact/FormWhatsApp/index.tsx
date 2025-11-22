import { useForm } from "react-hook-form";
import { formatPhone } from "@/utils/masks";
import { ConfiguracoesDoSiteDocumentData, Simplify } from "prismicio-types";

import { PrismicRichText } from "@prismicio/react";
interface IFormData {
  nome: string;
  sobrenome: string;
  email: string;
  telefone: string;
  mensagem: string;
}
export default function FormWhatsApp(
  props: Simplify<ConfiguracoesDoSiteDocumentData>
) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<IFormData>();

  const onSubmit = (data: IFormData) => {
    const { nome, sobrenome, email, telefone, mensagem } = data;
    const text = `Olá, meu nome é ${nome} ${sobrenome}.\nEmail: ${email}\nTelefone: ${telefone}\nMensagem: ${mensagem}`;
    const encodedText = encodeURIComponent(text);
    const whatsappLink = `https://wa.me/55${props.numero_de_whatsapp}?text=${encodedText}`;

    window.open(whatsappLink, "_blank");
  };

  return (
    <form
      style={{
        ["--fundo-whatsapp" as any]: props.cor_de_botao_whatsapp || "#4CAF50",
        ["--texto-whatsapp" as any]:
          props.cor_de_texto_do_botao_whatsapp || "#fffff",
      }}
      onSubmit={handleSubmit(onSubmit)}
      className={`p-6 rounded-xl shadow-lg w-full mx-auto space-y-4`}
    >
      <strong className="subtitle text-destaque-contato md:text-left text-center">
        Contato
      </strong>
      <h2 className={`section_title md:text-left text-center`}>
        {props.titulo_contato || "Entre em contato conosco!"}
      </h2>
      <div className="md:text-left text-center">
        <PrismicRichText field={props.subtitulo_contato} />
      </div>
      <div className="h-1 w-[96px] bg-destaque-contato"></div>
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-4 text-destaque-text`}
      >
        <div>
          <label className="block text-sm font-medium">Nome</label>
          <input
            {...register("nome", { required: "Nome é obrigatório" })}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 text-black"
            placeholder="Nome"
          />
          {errors.nome && (
            <p className="text-red-500 text-sm">{errors.nome.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium">Sobrenome</label>
          <input
            {...register("sobrenome", { required: "Sobrenome é obrigatório" })}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 text-black"
            placeholder="Sobrenome"
          />
          {errors.sobrenome && (
            <p className="text-red-500 text-sm">{errors.sobrenome.message}</p>
          )}
        </div>
      </div>
      <div
        className={`grid grid-cols-1 md:grid-cols-1 gap-4 text-destaque-text`}
      >
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            {...register("email", {
              required: "Email é obrigatório",
              pattern: {
                value: /[^@\s]+@[^@\s]+\.[^@\s]+/,
                message: "Email inválido",
              },
            })}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 text-black"
            placeholder="Email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium">Telefone</label>
          <input
            {...register("telefone", {
              onChange: (e) => {
                const value = formatPhone(e.target.value);
                setValue("telefone", value);
              },
              required: "Telefone é obrigatório",
            })}
            className="mt-1 w-full border border-gray-300 rounded-md p-2 text-black"
            placeholder="Telefone"
          />
          {errors.telefone && (
            <p className="text-red-500 text-sm">{errors.telefone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-destaque-text">
          Mensagem
        </label>
        <textarea
          {...register("mensagem", { required: "Mensagem é obrigatória" })}
          className="mt-1 w-full border border-gray-300 rounded-md p-2 text-black"
          placeholder="Sua mensagem ..."
          rows={4}
        />
        {errors.mensagem && (
          <p className="text-red-500 text-sm">{errors.mensagem.message}</p>
        )}
      </div>

      <div className="flex md:flex-end">
        <button
          type="submit"
          className={`bg-fundo-whatsapp text-texto-whatsapp p-3 rounded-md md:ml-auto w-full`}
        >
          Enviar uma mensagem
        </button>
      </div>
    </form>
  );
}
