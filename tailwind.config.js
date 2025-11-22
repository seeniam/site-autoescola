const defaultTheme = require("tailwindcss/defaultTheme");
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      container: {
        center: true,
        padding: "30px",
      },
      margin: {
        section: "200px;",
        section_sm: "100px;",
      },
      colors: {
        //Cores do projeto
        primary: "var(--primary-color)",
        "primary-text": "var(--primary-text-color)",
        secondary: "var(--secondary-color)",
        "secondary-text": "var(--secondary-text-color)",
        "fundo-whatsapp": "var(--fundo-whatsapp)",
        "texto-whatsapp": "var(--texto-whatsapp)",

        // Navbar
        "fundo-navbar": "var(--fundo-navbar)",
        "texto-navbar": "var(--texto-navbar)",
        "cor-fundo-botao-agendar": "var(--cor-fundo-botao-agendar)",
        "cor-texto-botao-agendar": "var(--cor-texto-botao-agendar)",

        // Cabeçalho
        "fundo-cabecalho": "var(--fundo-cabecalho)",
        "texto-cabecalho": "var(--texto-cabecalho)",
        "destaque-cabecalho": "var(--destaque-cabecalho)",

        // Benefícios
        "fundo-beneficios": "var(--fundo-beneficios)",
        "texto-beneficios": "var(--texto-beneficios)",
        "destaque-beneficios": "var(--destaque-beneficios)",

        // Serviços
        "fundo-servicos": "var(--fundo-servicos)",
        "texto-servicos": "var(--texto-servicos)",
        "destaque-servicos": "var(--destaque-servicos)",
        "fundo-servicos-card-impar": "var(--fundo-servicos-card-impar)",
        "texto-servicos-card-impar": "var(--texto-servicos-card-impar)",
        "fundo-servicos-card-par": "var(--fundo-servicos-card-par)",
        "texto-servicos-card-par": "var(--texto-servicos-card-par)",

        // Cursos
        "fundo-cursos": "var(--fundo-cursos)",
        "texto-cursos": "var(--texto-cursos)",
        "destaque-cursos": "var(--destaque-cursos)",

        // Depoimentos
        "fundo-depoimentos": "var(--fundo-depoimentos)",
        "texto-depoimentos": "var(--texto-depoimentos)",
        "destaque-depoimentos": "var(--destaque-depoimentos)",
        "fundo-card-depoimentos": "var(--fundo-card-depoimentos)",
        "texto-card-depoimentos": "var(--texto-card-depoimentos)",

        // Sobre nós
        "fundo-sobre-nos": "var(--fundo-sobre-nos)",
        "texto-sobre-nos": "var(--texto-sobre-nos)",
        "destaque-sobre-nos": "var(--destaque-sobre-nos)",

        // Contato
        "fundo-contato": "var(--fundo-contato)",
        "texto-contato": "var(--texto-contato)",
        "destaque-contato": "var(--destaque-contato)",

        // Mapa
        "fundo-mapa": "var(--fundo-mapa)",
        "texto-mapa": "var(--texto-mapa)",

        // Rodapé
        "fundo-rodape": "var(--fundo-rodape)",
        "texto-rodape": "var(--texto-rodape)",

        //Serviços
        "texto-cta": "var(--texto-cta)",
        "borda-cta": "var(--borda-cta)",
        "fundo-descricao": "var(--fundo-descricao)",
        "texto-descricao": "var(--texto-descricao)",

        //Cursos
        "fundo-cta-cursos": "var(--fundo-cta-cursos)",
        "texto-cta-cursos": "var(--texto-cta-cursos)",
        "fundo-lista-cursos": "var(--fundo-lista-cursos)",
        "texto-lista-cursos": "var(--texto-lista-cursos)",
        "destaque-lista-cursos": "var(--destaque-lista-cursos)",

        //Página de matrícula
        "fundo-beneficios": "var(--fundo-beneficios)",
        "texto-beneficios": "var(--texto-beneficios)",
        "fundo-conteudo": "var(--fundo-conteudo)",
        "texto-conteudo": "var(--texto-conteudo)",
        "fundo-professores": "var(--fundo-professores)",
        "texto-professores": "var(--texto-professores)",
        "fundo-faq": "var(--fundo-faq)",
        "texto-faq": "var(--texto-faq)",
        "fundo-cta-faq": "var(--fundo-cta-faq)",
        "texto-cta-faq": "var(--texto-cta-faq)",
        "fundo-cta-flutuante": "var(--fundo-cta-flutuante)",
        "texto-cta-flutuante": "var(--texto-cta-flutuante)",
        "destaque-cta-flutuante": "var(--destaque-cta-flutuante)",

        title: "#1B1B1B",
        dark: "#131313",
        "light-green": "#fadd5b",
        "dark-green": "#7ad858",
      },
      backgroundImage: {
        "hero-bg": "url('/hero-bg.jpg')",
      },
      fontFamily: {
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
};
