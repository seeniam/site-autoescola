import Image from "next/image";
import React from "react";

const AutoresSection = () => {
  const autores = [
    {
      nome: "Ordeli Savedra Gomes",
      descricao:
        "Tenente Coronel da Reserva da Brigada Militar/RS. Possui na Brigada Militar os cursos de Formação de Oficiais; Especialização em Polícia Ostensiva; Avançado de Administração Policial Militar; Especialização em Gestão de Segurança Pública, 1º lugar (Faculdade IDEAU). Especialista em Segurança Pública pela Pontifícia Universidade Católica do Rio Grande do Sul – PUCRS, 1º lugar. Bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC. Especialista em Gestão e Legislação de Trânsito pela Faculdade Unileya, de Brasília. Professor de Legislação de Trânsito nos cursos de formação de Instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/Unisc, de 1997 a 2019 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre, CEFI Porto Alegre e Cuiabá, Gestão Estratégica de Trânsito da Faculdade ATAME, Brasília e Gestão e Direito de Trânsito da UNISC. Sócio das empresas Trânsito Brasil de A a Z e da UNITEG.",
      especialidade: "Especialista em Gestão e Legislação de Trânsito",
      imagem: "/ordeli.jpeg",
    },
    {
      nome: "Josimar Campos Amaral",
      descricao:
        "Especialista em Direito, Educação e Segurança no Trânsito; Especialista em Logística e Transportes; Gestor de Recursos Humanos; Coach Integral Sistêmico; Autor do Livro Processo administrativo de Trânsito, 1ª Ed, 2018, Editora Juruá/PR – Professor Convidado nos Cursos de Pós-Graduação na Cadeira de Processo Administrativo de Trânsito, Legislação de Trânsito, Direção Defensiva e Estatística Aplicada no Trânsito; Faculdade Atame (Brasília/Goiânia), Faculdade Legale (São Paulo), Centro Universitário Internacional UNINTER (Curitiba), Universidade de Santa Cruz do Sul UNISC, Professor de Gestão de Pessoas na Unidade de Ensino Superior da Academia Militar do Espírito Santo; Professor nos Cursos de Formação e Atualização de Agente de Trânsito, Legislação de Trânsito, Legislação Aplicada, O Papel Educador do Agente, Ética Profissional e Cidadania; Professor de Legislação de Trânsito nos Cursos de Formação para Profissionais Habilitados/Credenciados na área de Trânsito (Instrutor Teórico e Prático, Examinador e Diretores de CFC); Palestrante e Facilitador de Cursos Capacitação Didático-Pedagógica para Instrutor de Trânsito, Capacitação Didático-Pedagógica para Servidores dos órgãos pertencentes ao Sistema Nacional de Trânsito; Sócio da empresa Trânsito Brasil de A a Z, Sócio da UNICFC Tecnologia, Observador Certificado – Observatório Nacional de Segurança Viária.",
      especialidade:
        "Especialista em Direito, Educação e Segurança no Trânsito",
      imagem: "/josimar.jpeg",
    },
  ];

  return (
    <div className="bg-white py-10">
      <h2 className="text-center text-yellow-500 text-4xl font-bold mb-8">
        Junte-se a nós
      </h2>
      <p
        className="text-center text-lg mb-8"
        style={{
          color: "rgb(129, 97, 161)",
          fontWeight: 600,
          fontSize: "25px",
        }}
      >
        Venha com nossos professores!
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto px-4">
        {autores.map((autor, index) => (
          <div
            key={index}
            className="shadow-lg rounded-lg p-6 flex flex-col items-center transition-transform transform hover:scale-105"
            style={{ backgroundColor: "rgb(129, 97, 161)", margin: "30px" }}
          >
            <div className="relative">
              <Image
                src={autor.imagem}
                alt={`Foto de ${autor.nome}`}
                className="w-32 h-32 rounded-full object-cover border-4 border-yellow-500"
                width={128}
                height={128}
              />
              <div className="absolute inset-0 border-2 border-yellow-500 rounded-full animate-pulse"></div>
            </div>
            <h3 className="text-xl font-semibold text-white mt-4">
              {autor.nome}
            </h3>
            <p
              className="text-sm text-white text-justify mt-2 mb-4"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {autor.descricao}
            </p>
            <span
              className="text-white text-xs font-medium px-4 py-2 rounded-full"
              style={{ backgroundColor: "rgb(234, 180, 8)" }}
            >
              {autor.especialidade}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AutoresSection;
