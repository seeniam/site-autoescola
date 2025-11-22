import { NextResponse, NextRequest } from "next/server";

const courses = [
  {
    id: 1,
    title: "RECICLAGEM PARA CONDUTORES INFRATORES",
    slug: "reciclagem-para-condutores",
    banner: "/banner-reciclagem.png",
    duration: "30h/a",
    teachers: [
      {
        id: 2,
        name: "Josimar Amaral",
        resume:
          "Especialista em Direito, Educação e Segurança no Trânsito; Especialista em Gestão de Trânsito, Especialista em Logística e Transportes; Gestor de Recursos Humanos; Coachintegral Sistêmico; Autor do Livro Processo Administrativo De Trânsito, 1 ª ED, 2018, Editora Juruá/PR.",
        image_file_name: "WhatsApp_Image_2021-02-22_at_01.13.49.jpeg",
        image: "/josimar.png",
      },
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A solução ideal para reabilitação e segurança no trânsito",
      short_description: `<p>
      O curso de reciclagem para condutores infratores é uma medida educacional e corretiva essencial, adotada pelos órgãos de trânsito para motoristas que cometeram infrações muito severas, a exemplo da alcoolemia ou que sejam reincidentes, com determinado somatório de pontos em seu prontuário. 
      <br />
      <br />
      
      Esse curso de reciclagem de motoristas visa aumentar a consciência sobre as normas de trânsito, reforçar a segurança viária e oferecer uma oportunidade para os condutores refletirem sobre suas ações no tráfego.
      </p>`,
      see_how_title: "Como funciona o curso de reciclagem",
      see_how_description:
        "O processo começa com a notificação da penalidade de Suspensão do Direito de Dirigir ao condutor. O motorista precisa cumprir a penalidade e durante o período de suspensão realizar o Curso de Reciclagem e a respectiva avaliação. A prova possui 30 (trinta) questões e o condutor deve acertar ao menos 70% (setenta por cento) para ser aprovado.",
      course_video: "/video-reciclagem.mp4",
      course_mockup: "/mockup.png",
    },
    content: `
       <div class="flex flex-col gap-3">
          <strong class="block mt-10">Curso de Reciclagem para Condutores Infratores: A Solução Ideal para Regularização, Conscientização e Segurança no Trânsito</strong>
             <br />
                  <br />
            <p class="text-title">
             O curso de reciclagem para condutores infratores é uma penalidade acessória à Suspensão do Direito de Dirigir, sendo medida educacional e corretiva essencial, adotada obrigatoriamente pelos órgãos de trânsito para motoristas que cometeram infrações muito severas, que preveem além da Multa a penalidade de Suspensão do Direito de Dirigir, a exemplo da alcoolemia ou do excesso de velocidade além de 50% acima do limite regulamentar ou de infrações de trânsito punidas apenas com multa, mas com determinado somatório de pontos em seu prontuário.
              <br />
              <br />
             Esse curso de reciclagem de motoristas visa aumentar a consciência sobre as normas de trânsito, reforçar a segurança viária e oferecer uma oportunidade para os condutores refletirem sobre suas ações no contexto do trânsito.
            </p>
            </div>

            <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">  COMO FUNCIONA O CURSO DE RECICLAGEM:  </strong>
                <br />
                <br />
              <p class="text-title">
                O processo começa com a notificação da penalidade de Suspensão do Direito de Dirigir ao condutor. O motorista precisa cumprir a penalidade e durante o período de suspensão realizar o Curso de Reciclagem e a respectiva avaliação. A prova possui 30 (trinta) questões e o condutor deve acertar ao menos 70% (setenta por cento) para ser aprovado. 
              </p>
            </div>

            <div class="flex flex-col gap-3">
              <strong class="text-title text-lg block">
              IMPORTÂNCIA DO CURSO DE RECICLAGEM:
              </strong>
              <br />
              <br />
              <p class="text-title">
              A participação no curso de reciclagem é um pré-requisito indispensável para reabilitar o condutor e garantir a segurança no trânsito. O curso de reciclagem da Via Motorista cobre uma variedade de tópicos essenciais, incluindo:
              <br />
              <br />
       
              <ul class="list-disc pl-5">
                <li> Normas de Circulação e Conduta, documentos e penalidades de trânsito</li>
                <li>Direção defensiva</li>
                <li>Primeiros socorros</li>
                <li>Relacionamento Interpessoal</li>
                <li>Outros temas relacionados à segurança viária</li>
              </ul>        
              </p>
            </div>
            <div class="flex flex-col gap-3">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
              <br />
              <br />
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>          
              </p>
            </div>
            
    `,
    tableData: {
      title: "Reciclagem para Condutores Infratores",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Relacionamento Interpessoal",
      ],
      rows: [
        [
          "I - Sistema Nacional de Trânsito",
          "II - Normas Gerais de Circulação",
          "III - Vias e Documentos",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
          "VI - Crimes de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Conceitos de Relacionamento Interpessoal",
          "II - Relacionamento Interpessoal",
        ],
      ],
    },
    codigoCurso: 1,
    code: "1",
    amount: 347.4,
    image_url: "/RECICLAGEM.png",
    meta_tags:
      "Curso de reciclagem para condutores infratores, Segurança no trânsito, Direção defensiva, Suspensão da CNH, Regras de trânsito, Curso de reciclagem de motoristas, Primeiros socorros no trânsito, Reabilitação de motoristas",
  },
  {
    id: 2,
    title: "ATUALIZAÇÃO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE ESCOLARES",
    slug: "atualizacao-para-condutores-de-veiculos-de-transporte-de-escolares",
    banner: "/banner-atualizacao-condutores-veiculos-escolares.png",
    duration: "16h/a",
    teachers: [
      {
        id: 2,
        name: "Josimar Amaral",
        resume:
          "Especialista em Direito, Educação e Segurança no Trânsito; Especialista em Gestão de Trânsito, Especialista em Logística e Transportes; Gestor de Recursos Humanos; Coachintegral Sistêmico; Autor do Livro Processo Administrativo De Trânsito, 1 ª ED, 2018, Editora Juruá/PR.",
        image_file_name: "WhatsApp_Image_2021-02-22_at_01.13.49.jpeg",
        image: "/josimar.png",
      },
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description: `O Curso de Atualização para Condutores de Veículos de Transporte de Escolares é projetado para atualizar motoristas que desejam seguir operando veículos utilizados no transporte de estudantes.<br /><br /> Este curso assegura que os motoristas desenvolvam as habilidades, conhecimentos e responsabilidades necessários para garantir a segurança dos alunos durante o trajeto de ida e volta à escola.`,
      see_how_title: "Como funciona o curso de atualização",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "/Atualização de transporte de escolares.mp4",
      course_mockup: "/mockup-atualizacao-escolar.png",
    },
    content: `
       <div class="flex flex-col gap-3 mt-10">
  
         
            <p class="text-title">
             O Curso de Atualização para Condutores de Veículos de Transporte de Escolares é projetado para atualizar motoristas que desejam seguir operando veículos utilizados no transporte de estudantes. Este curso assegura que os motoristas desenvolvam as habilidades, conhecimentos e responsabilidades necessários para garantir a segurança dos alunos durante o trajeto de ida e volta à escola.
            </p>
            </div>

           
              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
            ONDE PODEREI TRABALHAR?
            </strong>
             
            <p class="text-title">
             Após a conclusão do curso de Atualização, você estará habilitado e regularizado como motorista de Transporte de <b>Veículos Escolares</b>, podendo atuar em diversas áreas, como:
            </p>

              <ul class="list-disc pl-5">
              <li>Micro-ônibus para deslocamento de estudantes</li>
              <li>Transporte de vans para alunos de diversas faixas etárias</li>
              <li>Prestação de serviços para governos e prefeituras</li>
              <li>Prestação de serviços particulares</li>                 
              </ul>
            </div>          
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                  SOBRE A LEGISLAÇÃO
                </strong>

             
               <p class="text-title">
            O curso é totalmente online e regulamentado pelo <b>SENATRAN</b>, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.
            </p>
            </div>


            <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

               
            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>

            <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
             
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>
                
              </p>
            </div> 
          
    `,
    tableData: {
      title:
        "Atualização para condutores de veículo de transporte de escolares",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Relacionamento Interpessoal Transporte Escolar",
      ],
      rows: [
        [
          "I - Retomada dos Conteúdos do Curso de Especialização",
          "II - Legislação Específica sobre Transporte Escolar",
          "III - Atualização sobre Resoluções, Leis e outros Documentos Legais",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Atualização dos conteúdos trabalhados durante o curso relacionando a teoria e prática",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Conceitos de Relacionamento Interpessoal",
          "II - Relacionamento Interpessoal Escolares",
          "III - Relacionamento Interpessoal",
        ],
      ],
    },
    codigoCurso: 2,
    code: "2",
    amount: 220,
    image_url: "/ATUALIZAÇÃO_ESCOLAR.png",
    meta_tags:
      "Curso de Transporte de Veículos Escolares, Qualificação de motoristas escolares, Transporte escolar seguro, Micro-ônibus escolar habilitação, Van escolar qualificação, Certificado de transporte escolar Detran, Curso online de transporte escolar, SENATRAN regulamentação transporte escolar",
  },
  {
    id: 3,
    title:
      "ATUALIZAÇÃO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE COLETIVO DE PASSAGEIROS",
    slug: "atualizacao-para-condutores-de-veiculos-de-transporte-coletivo-de-escolares-passageiros",
    banner: "/banner-atualizacao-coletivo-de-passageiros.png",
    duration: "16h/a",
    teachers: [
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description: `O Curso de Atualização para Condutores de Veículo de Transporte Coletivo de Passageiros, obrigatório pela legislação de trânsito, é destinado à atualização de motoristas que precisam regularizar, aperfeiçoar e atualizar suas habilidades como profissionais no transporte de pessoas. <br/><br/> O curso atualiza motoristas para conduzirem transportes coletivos de maneira segura e eficaz.`,
      see_how_title: "Como funciona o curso de atualização",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "/Atualização de Passageiros.mp4",
      course_mockup: "/mockup-transporete-coletivo.png",
    },
    content: `
       <div class="flex flex-col gap-3 mt-10">
       <strong class="text-title text-lg block">
            O QUE É O CURSO?
            </strong>
 
      
            <p class="text-title">
          O Curso de Atualização para Condutores de Veículo de Transporte Coletivo de Passageiros, obrigatório pela legislação de trânsito, é destinado à atualização de motoristas que precisam regularizar, aperfeiçoar e atualizar suas habilidades como profissionais no transporte de pessoas. O curso atualiza motoristas para conduzirem transportes coletivos de maneira segura e eficaz.
            </p>
      </div>

              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
            ONDE PODEREI TRABALHAR?
            </strong>
           
            <p class="text-title">
          Após a conclusão do curso, você estará habilitado e regularizado como motorista de Transporte Coletivo de Passageiros, podendo atuar em diversas áreas, tais como:
            </p>
        
          
              <ul class="list-disc pl-5">
              <li>Ônibus rodoviários em todo o território nacional</li>
              <li>Transportes públicos urbanos, metropolitanos e áreas rurais</li>
              <li>Transportes de turismo e excursões</li>
              <li>Além de ampliar suas oportunidades no mercado de trabalho, você poderá atuar como motorista autônomo.</li>                 
              </ul>
                   </div>
                 
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
               VANTAGENS DE FAZER O CURSO ONLINE
                </strong>

              

                <p class="text-title">
           As vantagens do curso online incluem:
            </p>
                     <ul class="list-disc pl-5">
              <li>Certificado Válido: Reconhecido pelos órgãos competentes, assim como no curso presencial.</li>
              <li>Comodidade: Estude no conforto da sua casa ou onde preferir.</li>
              <li>Flexibilidade: Concilie os estudos com sua agenda pessoal e profissional, acessando o conteúdo sempre que precisar.</li>
              <li>Economia: Sem gastos com deslocamento, lanches ou taxas extras.</li>                 
              </ul>
           
            </div>

            <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
      SOBRE A LEGISLAÇÃO
            </strong>
           
            <p class="text-title">
         O curso é totalmente online e regulamentado pelo SENATRAN, conforme a resolução 789, e a plataforma online é homologada pelas normas da portaria 1.152.

            </p>
            </div>


            <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>


                     <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
               ACESSO AOS MÓDULOS
                </strong>

           
                <p class="text-title">
          O curso é completo e de fácil entendimento, abrangendo os seguintes módulos:
            </p>
                     <ul class="list-disc pl-5">
              <li>Módulo 1 – 10h aula: Legislação de Trânsito</li>
              <li>Módulo 2 – 15h aula: Direção Defensiva</li>
              <li>Módulo 3 – 10h aula: Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social</li>
              <li>Módulo 4 – 15h aula: Relacionamento Interpessoal</li>                 
              </ul>
           
            </div>

                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
         COMO SE MATRICULAR
                </strong>

            

                <p class="text-title">
         Para se matricular, você precisa:
            </p>
                     <ul class="list-disc pl-5">
              <li>Ser maior de 21 anos</li>
              <li>Possuir habilitação na categoria D</li>
              <li>Não estar cumprindo pena de suspensão do direito de dirigir, cassação da CNH</li>
              <li>Estar ciente e de acordo com a exigência do DETRAN e SENATRAN para a identificação por Reconhecimento Facial</li>                 
              <li>Estar ciente e de acordo com a resolução 928/22 para realização de exame teórico presencial no Detran após a conclusão do curso EADl</li>                 
              </ul>
           
            </div>

            <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
          
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>            
              </p>
            </div>
          
    `,
    tableData: {
      title:
        "Atualização para condutores de veículo de transporte coletivo de passageiros",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Relacionamento Interpessoal Coletivo",
      ],
      rows: [
        [
          "I - Retomada dos Conteúdos do Curso de Especialização",
          "II - Legislação Específica sobre Transporte Escolar",
          "III - Atualização sobre Resoluções, Leis e outros Documentos Legais",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Atualização dos conhecimentos desenvolvidos no curso - Coletivo de Passageiros",
          "II - Relação da Teoria e Prática",
        ],
      ],
    },
    codigoCurso: 3,
    code: "3",
    amount: 220,
    image_url: "/ATUALIZAÇÃO_COLETIVO.png",
    meta_tags:
      "Curso de Atualização de Transporte Coletivo de Passageiros, Qualificação de motoristas de ônibus, Transporte coletivo habilitação, Curso online de transporte coletivo, Certificado de transporte coletivo Detran, SENATRAN regulamentação transporte coletivo, Direção defensiva, Curso de motorista de transporte público",
  },
  {
    id: 4,
    title:
      "ATUALIZAÇÃO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE CARGAS DE PRODUTOS PERIGOSOS",
    slug: "atualizacao-para-condutores-de-veiculos-de-transporte-de-cargas-de-produtos-perigosos",
    banner: "/banner-atualizacao-cargas-perigosas.png",
    duration: "16/a",
    teachers: [
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description: `O Curso de Atualização de Condutores de Veículos de Transporte de Produtos Perigosos – CVTPP oferece aos motoristas a necessária atualização dos conhecimentos essenciais sobre os riscos, normas de segurança, legislação vigente e boas práticas no trânsito.<br/><br/> Esse curso é vital para garantir a segurança do condutor, dos demais usuários das vias e das empresas envolvidas com o transporte de produtos perigosos.`,
      see_how_title: "Como funciona o curso de atualização",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "",
      course_mockup: "/mockup-cargas-perigosas.png",
    },
    content: `
   

              <div class="flex flex-col gap-3 mt-10">
            <strong class="text-title text-lg block">
               O QUE É O CURSO?
                </strong>
              
            <p class="text-title">
       O Curso de Atualização de Condutores de Veículos de Transporte de Produtos Perigosos – CVTPP oferece aos motoristas a necessária atualização dos conhecimentos essenciais sobre os riscos, normas de segurança, legislação vigente e boas práticas no trânsito. Esse curso é vital para garantir a segurança do condutor, dos demais usuários das vias e das empresas envolvidas com o transporte de produtos perigosos.
            </p>
        
                   </div>
                 
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
               ONDE PODEREI TRABALHAR?
                </strong>

               

                <p class="text-title">
           Após concluir o curso MOPP, você estará habilitado e regularizado pelas leis de trânsito para atuar como motorista de Transporte de Produtos Perigosos, podendo conduzir veículos que transportem:
            </p>
                     <ul class="list-disc pl-5">
              <li>Líquidos inflamáveis</li>
              <li>Produtos transportados a altas temperaturas</li>
              <li>Explosivos</li>
              <li>Gases</li>                 
              <li>Sólidos inflamáveis</li>                 
              <li>Substâncias oxidantes e peróxidos orgânicos</li>                 
              <li>Substâncias tóxicas e substâncias infectantes</li>                 
              <li>Substâncias radioativas</li>                 
              <li>Corrosivos</li>                 
              <li>Substâncias perigosas diversas</li>                              
              </ul>
           
            </div>

            <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
      SOBRE A LEGISLAÇÃO
            </strong>
          
            <p class="text-title">
         O curso MOPP Online é autorizado pela Senatran por meio da resolução 928 do Contran. O curso é válido em todo o Brasil, com aprovação por todos os Detrans.

            </p>
            </div>


            <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

          
            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>
            <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
             
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>            
              </p>
            </div>      
    `,
    tableData: {
      title:
        "Atualização para condutores de veículo de transporte de cargas de produtos perigosos",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Movimentação e operação de produtos perigosos",
      ],
      rows: [
        [
          "I - Retomada dos Conteúdos do Curso de Especialização",
          "II - Infrações de Trânsito",
          "III - Legislação Específica sobre Transporte de Produtos Perigosos",
          "IV - Atualização sobre Resoluções, Leis e outros Documentos Legais",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Prevenção de Incêndio e Certificados",
          "II - Certificação e Inspeção de Equipamentos",
          "III - Equipamentos de Proteção Individual e para Situações de Emergência",
        ],
      ],
    },
    codigoCurso: 4,
    code: "4",
    amount: 220,
    image_url: "/ATUALIZAÇÃO_MOPP.png",
    meta_tags:
      "Curso MOPP, Transporte de produtos perigosos, Curso de condutores de produtos perigosos, Certificação MOPP online, Segurança no transporte de substâncias perigosas, Legislação MOPP, Curso de motorista MOPP, Senatran curso MOPP",
  },
  {
    id: 5,
    title: "ATUALIZAÇÃO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE EMERGÊNCIA",
    slug: "atualizacao-para-condutores-de-veiculos-de-transporte-de-emergenia",
    banner: "/atualizacao-de-emergência.png",
    duration: "16h/a",
    teachers: [
      {
        id: 2,
        name: "Josimar Amaral",
        resume:
          "Especialista em Direito, Educação e Segurança no Trânsito; Especialista em Gestão de Trânsito, Especialista em Logística e Transportes; Gestor de Recursos Humanos; Coachintegral Sistêmico; Autor do Livro Processo Administrativo De Trânsito, 1 ª ED, 2018, Editora Juruá/PR.",
        image_file_name: "WhatsApp_Image_2021-02-22_at_01.13.49.jpeg",
        image: "/josimar.png",
      },
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description:
        "O Curso de Atualização para Condutores de Veículos de Emergência é uma qualificação destinada a pessoas que desejam prosseguir trabalhando na condução de veículos de socorro, como ambulâncias, carros de salvamento e motos de apoio, tanto no setor privado quanto no público. <br/><br/>Também se destina aos condutores dos demais veículos de Emergência elencados no Inc. VII, art. 29, do Código de Trânsito Brasileiro.",
      see_how_title: "Como funciona o curso de atualização",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "/Atualização de Transporte de Emergencia.mp4",
      course_mockup: "/mockup-atualizacao-emergencia.png",
    },
    content: `
 


      <div class="flex flex-col gap-3 mt-10">
          <strong class="text-title text-lg block">
       O QUE É O CURSO?
            </strong>
        
             <p class="text-title">
        O Curso de Atualização para Condutores de Veículos de Emergência é uma qualificação destinada a pessoas que desejam prosseguir trabalhando na condução de veículos de socorro, como ambulâncias, carros de salvamento e motos de apoio, tanto no setor privado quanto no público. Também se destina aos condutores dos demais veículos de Emergência elencados no Inc. VII, art. 29, do Código de Trânsito Brasileiro.

            </p>
      </div>

              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
            ONDE PODEREI TRABALHAR?
            </strong>
             
            <p class="text-title">
        Após concluir o curso, você estará habilitado e regularizado como motorista de Veículos de Serviços de Emergência, podendo atuar conduzindo:
            </p>
        
          
              <ul class="list-disc pl-5">
              <li>Veículos destinados ao socorro de incêndio e salvamento</li>
              <li>Ambulâncias de urgência e emergência</li>
              <li>Motos de apoio das unidades de saúde</li>           
              </ul>
              
              </div>
                 
            
                 <div class="flex flex-col gap-3">
                <strong class="text-title text-lg block">
              QUAIS AS VANTAGENS DE FAZER O CURSO ONLINE?
                </strong>

                <p class="text-title">
          O curso online oferece diversas vantagens:
            </p>
              <ul class="list-disc pl-5">
              <li>Certificado Válido: Reconhecido pelos órgãos competentes, assim como o curso presencial.</li>
              <li>Comodidade: Estude no conforto da sua casa ou de qualquer outro lugar.</li>
              <li>Flexibilidade: Concilie os estudos com sua agenda, acessando o conteúdo sempre que precisar.</li>
              <li>Economia: Sem gastos extras com deslocamento, alimentação ou taxas adicionais.</li>                 
              </ul>
           
            </div>

             <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
      QUAIS CONTEÚDOS VOCÊ TERÁ ACESSO?
            </strong>
           
            <p class="text-title">
        O Curso de Condutor de Veículos de Emergência se divide em dois tipos:
            </p>
            
     <ul class="list-disc pl-5">
              <li>Curso de Formação: 50 horas de aula</li>
              <li>Curso de Atualização: 16 horas de aula</li>
                     
              </ul>

            </div>

          
      <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
      O QUE EU PRECISO PARA ME MATRICULAR?
            </strong>
         
            <p class="text-title">
        Para se matricular, você precisa:
            </p>
            
     <ul class="list-disc pl-5">
              <li>Ter pelo menos 21 anos</li>
              <li>Possuir uma carteira de habilitação válida no mínimo na categoria "B"</li>
              <li>Não ter cometido nenhuma infração grave ou gravíssima nos últimos 12 meses e não estar com a CNH cassada ou suspensa</li>
              <li>Estar ciente da resolução 928/22, que exige realização de exame teórico presencial no Detran após a conclusão do curso EAD</li>
                     
              </ul>

            </div>

              <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                SOBRE A LEGISLAÇÃO
                </strong>

           
            
               <p class="text-title">
        O curso é na modalidade EAD, regulamentado pela resolução 789/2020 do CONTRAN e autorizado pela Senatran.
            </p>
            </div>

            <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

               
            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>

          <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
            
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>             
              </p>
          </div>
                   
          
    `,
    tableData: {
      title:
        "Atualização para condutores de veículo de transporte de emergência",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Relacionamento Interpessoal Emergência",
      ],
      rows: [
        [
          "I - Retomada dos Conteúdos do Curso de Especialização",
          "II - Legislação Específica sobre Transporte Escolar",
          "III - Atualização sobre Resoluções, Leis e outros Documentos Legais",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
          "VI - Atualização dos conteúdos trabalhados durante o curso relacionado a teoria e prática (Emergência)",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Atualização dos conhecimentos desenvolvidos no curso",
          "II - Relacionamento Interpessoal Emergência",
          "III - Relacionamento Interpessoal",
        ],
      ],
    },
    codigoCurso: 5,
    code: "5",
    amount: 220,
    image_url: "/ATUALIZAÇÃO_TRANSPORTE_DE_EMERGENCIA.png",
    meta_tags:
      "Curso de Transporte de Veículos de Emergência, Formação de motoristas de socorro, Transporte de veículos de emergência online, Certificação motorista de emergência, Curso de condução de ambulâncias, Curso EAD veículos de socorro, Legislação curso de emergência Senatran",
  },
  {
    id: 6,
    title:
      "ATUALIZAÇÃO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE CARGAS INDIVISÍVEIS",
    slug: "atualizacao-para-condutores-de-veiculos-de-transporte-de-cargas-indivisiveis",
    banner: "/atualizacao-indivisiveis.png",
    duration: "16h/a",
    teachers: [
      {
        id: 2,
        name: "Josimar Amaral",
        resume:
          "Especialista em Direito, Educação e Segurança no Trânsito; Especialista em Gestão de Trânsito, Especialista em Logística e Transportes; Gestor de Recursos Humanos; Coachintegral Sistêmico; Autor do Livro Processo Administrativo De Trânsito, 1 ª ED, 2018, Editora Juruá/PR.",
        image_file_name: "WhatsApp_Image_2021-02-22_at_01.13.49.jpeg",
        image: "/josimar.png",
      },
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description:
        "O Curso de Atualização de Condutores de Veículos de Transporte de Cargas Indivisíveis visa manter atualizados os profissionais que atuam no transporte de peças enormes que extrapolam os limites de peso e dimensões convencionais.<br /><br /> Este curso é essencial para aqueles que desejam se manter em uma profissão altamente valorizada no setor de transportes.",
      see_how_title: "Como funciona o curso de atualização",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "",
      course_mockup: "/mockup-cargas-indivisiveis.png",
    },
    content: `
       

      <div class="flex flex-col gap-3 mt-10">
          <strong class="text-title text-lg block">
       O QUE É O CURSO?
            </strong>
        
             <p class="text-title">
      O Curso de Atualização de Condutores de Veículos de Transporte de Cargas Indivisíveis visa manter atualizados os profissionais que atuam no transporte de peças enormes que extrapolam os limites de peso e dimensões convencionais. Este curso é essencial para aqueles que desejam se manter em uma profissão altamente valorizada no setor de transportes.
            </p>
      </div>

              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
           O QUE VOCÊ VAI APRENDER?
            </strong>
           
            <p class="text-title">
      Durante o curso, você aprenderá sobre:
            </p>
        
          
              <ul class="list-disc pl-5">
              <li>Técnicas de segurança no transporte de cargas indivisíveis.</li>
              <li>Planejamento de rotas para evitar obstáculos e garantir a entrega segura.</li>
              <li>Legislação específica para o transporte de cargas com dimensões e pesos elevados.</li>           
              <li>Operação de equipamentos especiais necessários para o manuseio e transporte dessas cargas.</li>           
              </ul>
              
              </div>
                 
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
          QUAIS TIPOS DE CARGAS VOCÊ PODERÁ TRANSPORTAR?
                </strong>

           

                <p class="text-title">
    Após a conclusão do curso, você estará capacitado para transportar uma variedade de cargas indivisíveis, incluindo:
            </p>
              <ul class="list-disc pl-5">
              <li>Asas de avião</li>
              <li>Guindastes</li>
              <li>Pás eólicas</li>
              <li>Vagões ferroviários</li>                 
              <li>Máquinas industriais</li>                 
              <li>Transformadores</li>                 
              <li>Entre outros itens de grande porte</li>                 
              </ul>
           
            </div>

             <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
    POR QUE FAZER ESTE CURSO?
            </strong>
           

            
          <ul class="list-disc pl-5">
              <li>Alta demanda no mercado: Profissionais qualificados para o transporte de cargas indivisíveis são altamente requisitados.</li>
              <li>Renomada habilitação: Obtenha um certificado reconhecido no mercado de trabalho.</li>
              <li>Oportunidades diversificadas: Trabalhe em projetos de grande escala para indústrias diversas.</li>
                     
              </ul>

            </div>

          
      <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
    VANTAGENS DO CURSO
            </strong>
             
          
            
     <ul class="list-disc pl-5">
              <li>Certificação válida: Reconhecida pelos órgãos competentes, válida por 5 anos em todo o território nacional.</li>
              <li>Flexibilidade e comodidade: Estude online no conforto de sua casa ou de onde preferir.</li>
              <li>Não ter cometido nenhuma infração grave ou gravíssima nos últimos 12 meses e não estar com a CNH cassada ou suspensa</li>
              <li>Garanta sua vaga no Curso de Transporte de Cargas Indivisíveis e torne-se um profissional altamente valorizado no mercado de transportes!</li>
                     
              </ul>

            </div>

        <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
           
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>
                         
              </p>
          </div>               
          
    `,
    tableData: {
      title:
        "Atualização para condutores de veículo de transporte de cargas indivisíveis",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Movimentação de cargas indivisíveis",
      ],
      rows: [
        [
          "I - Retomada dos Conteúdos do Curso de Especialização",
          "II - Legislação Específica sobre Transporte Escolar",
          "III - Atualização sobre Resoluções, Leis e outros Documentos Legais",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
          "VI - Atualização dos conteúdos trabalhados durante o curso relacionado a teoria e prática",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Movimentação de Cargas indivisíveis",
          "II - Tipos de Cargas Indivisíveis",
          "III - Outras cargas cujo transporte seja regulamentado pelo CONTRAN e riscos múltiplos",
        ],
      ],
    },
    codigoCurso: 6,
    code: "6",
    amount: 220,
    image_url: "/Atualização_Indivisíveis.png",
    meta_tags:
      "Curso Transporte de Cargas Indivisíveis, Transporte de cargas de grande porte, Formação para transporte de cargas especiais, Certificação de transporte de cargas indivisíveis, Curso online transporte de guindastes, Transporte de pás eólicas formação, Mercado de trabalho transporte especial",
  },
  {
    id: 7,
    title:
      "CURSO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE CARGA INDIVISÍVEL E OUTRAS",
    slug: "curso-para-condutores-de-veiculo-de-transporte-de-carga-indivisivel-e-outras",
    banner: "/formacao-indivisiveis.png",
    teachers: [
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description:
        "O Curso de Formação de Condutores de Veículos de Transporte de Cargas Indivisíveis é uma formação especializada que visa preparar profissionais para o transporte de peças enormes que extrapolam os limites de peso e dimensões convencionais. <br /><br/> Este curso é essencial para aqueles que desejam se destacar em uma profissão altamente valorizada no setor de transportes.",
      see_how_title: "Como funciona o curso",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "",
      course_mockup: "/mockup-curso-transporte-indivisiveis.png",
    },
    duration: "50h/a",
    content: `
       <div class="flex flex-col gap-3">
     <strong class="text-title text-lg block">

O QUE É O CURSO?
            </strong>

              <p class="text-title">
     O Curso de Formação de Condutores de Veículos de Transporte de Cargas Indivisíveis é uma formação especializada que visa preparar profissionais para o transporte de peças enormes que extrapolam os limites de peso e dimensões convencionais. Este curso é essencial para aqueles que desejam se destacar em uma profissão altamente valorizada no setor de transportes.

            </p>
      </div>


  

              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
           O QUE VOCÊ VAI APRENDER?
            </strong>
       
            <p class="text-title">
      Durante o curso, você aprenderá sobre:
            </p>
        
          
              <ul class="list-disc pl-5">
              <li>Técnicas de segurança no transporte de cargas indivisíveis.</li>
              <li>Planejamento de rotas para evitar obstáculos e garantir a entrega segura.</li>
              <li>Legislação específica para o transporte de cargas com dimensões e pesos elevados.</li>           
              <li>Operação de equipamentos especiais necessários para o manuseio e transporte dessas cargas.</li>           
              </ul>
              
              </div>
                 
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
          QUAIS TIPOS DE CARGAS VOCÊ PODERÁ TRANSPORTAR?
                </strong>

         

                <p class="text-title">
    Após a conclusão do curso, você estará capacitado para transportar uma variedade de cargas indivisíveis, incluindo:
            </p>
              <ul class="list-disc pl-5">
              <li>Asas de avião</li>
              <li>Guindastes</li>
              <li>Pás eólicas</li>
              <li>Vagões ferroviários</li>                 
              <li>Máquinas industriais</li>                 
              <li>Transformadores</li>                 
              <li>Entre outros itens de grande porte</li>                 
              </ul>
           
            </div>

             <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
    POR QUE FAZER ESTE CURSO?
            </strong>
              

            
          <ul class="list-disc pl-5">
              <li>Alta demanda no mercado: Profissionais qualificados para o transporte de cargas indivisíveis são altamente requisitados.</li>
              <li>Renomada habilitação: Obtenha um certificado reconhecido no mercado de trabalho.</li>
              <li>Oportunidades diversificadas: Trabalhe em projetos de grande escala para indústrias diversas.</li>
                     
              </ul>

            </div>

          
      <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
    VANTAGENS DO CURSO
            </strong>
             
          
            
     <ul class="list-disc pl-5">
              <li>Certificação válida: Reconhecida pelos órgãos competentes, válida por 5 anos em todo o território nacional.</li>
              <li>Flexibilidade e comodidade: Estude online no conforto de sua casa ou de onde preferir.</li>
              <li>Não ter cometido nenhuma infração grave ou gravíssima nos últimos 12 meses e não estar com a CNH cassada ou suspensa</li>
              <li>Garanta sua vaga no Curso de Transporte de Cargas Indivisíveis e torne-se um profissional altamente valorizado no mercado de transportes!</li>
                     
              </ul>

            </div>

    <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
          
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>
                       
              </p>
      </div>               
    `,
    tableData: {
      title:
        "Curso para condutores de veículo de transporte de carga indivisível e outras",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Movimentação de cargas indivisíveis",
      ],
      rows: [
        [
          "I - Sistema Nacional de Trânsito",
          "II - Normas Gerais de Circulação",
          "III - Vias e Documentos",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
          "VI - Crimes de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Movimentação de Cargas indivisíveis",
          "II - Tipos de Cargas Indivisíveis",
          "III - Outras cargas cujo transporte seja regulamentado pelo CONTRAN e riscos múltiplos",
        ],
      ],
    },
    codigoCurso: 7,
    code: "7",
    amount: 490,
    image_url: "/INDIVISÍVEIS.png",
    meta_tags:
      "Curso Transporte de Cargas Indivisíveis, Transporte de cargas de grande porte, Formação para transporte de cargas especiais, Certificação de transporte de cargas indivisíveis, Curso online transporte de guindastes, Transporte de pás eólicas formação, Mercado de trabalho transporte especial",
  },
  {
    id: 8,
    title:
      "CURSO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE PRODUTOS PERIGOSOS",
    slug: "curso-para-condutores-de-veiculo-de-transporte-de-produtos-perigosos",
    banner: "/formacao-cargas-perigosas.png",
    duration: "50h/a",
    teachers: [
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description:
        "O Curso de Condutores de Veículos de Transporte de Produtos Perigosos – CVTPP oferece aos motoristas conhecimentos essenciais sobre os riscos, normas de segurança, legislação vigente e boas práticas no trânsito.<br/><br/> Esse curso é vital para garantir a segurança do condutor, dos demais usuários das vias e das empresas envolvidas com o transporte de produtos perigosos",
      see_how_title: "Como funciona o curso",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "",
      course_mockup: "/mockup-curso-transporte-perigosos.png",
    },
    content: `
    

              <div class="flex flex-col gap-3 mt-10">
                 <strong class="text-title text-lg block">
       O QUE É O CURSO?
            </strong>
           
            <p class="text-title">
        O Curso de Condutores de Veículos de Transporte de Produtos Perigosos – CVTPP oferece aos motoristas conhecimentos essenciais sobre os riscos, normas de segurança, legislação vigente e boas práticas no trânsito. Esse curso é vital para garantir a segurança do condutor, dos demais usuários das vias e das empresas envolvidas com o transporte de produtos perigosos
            </p>
        
                   </div>
                 
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
               ONDE PODEREI TRABALHAR?
                </strong>

                <p class="text-title">
         Após concluir o curso de CVTPP, você estará habilitado e regularizado pelas leis de trânsito para atuar como motorista de Transporte de Produtos Perigosos, podendo conduzir veículos que transportem:
            </p>
                     <ul class="list-disc pl-5">
              <li>Líquidos inflamáveis</li>
              <li>Produtos transportados a altas temperaturas</li>
              <li>Explosivos</li>
              <li>Gases</li>                 
              <li>Sólidos inflamáveis</li>                 
              <li>Substâncias oxidantes e peróxidos orgânicos</li>                 
              <li>Substâncias tóxicas e substâncias infectantes</li>                 
              <li>Substâncias radioativas</li>                 
              <li>Corrosivos</li>                 
              <li>Substâncias perigosas diversas</li>                              
              </ul>
           
            </div>

           


            <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>
            
            <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
           
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>
                          
              </p>
            </div>
    `,
    tableData: {
      title:
        "Curso para condutores de veículo de transporte de produtos perigosos",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Movimentação e operação de produtos perigosos",
      ],
      rows: [
        [
          "I - Sistema Nacional de Trânsito",
          "II - Normas Gerais de Circulação",
          "III - Vias e Documentos",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
          "VI - Crimes de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Prevenção de Incêndio e Certificados",
          "II - Certificação e Inspeção de Equipamentos",
          "III - Equipamentos de Proteção Individual e para Situações de Emergência",
        ],
      ],
    },
    codigoCurso: 8,
    code: "8",
    amount: 490,
    image_url: "/CARGAS_PERIGOSAS_(MOPP).png",
    meta_tags:
      "Curso MOPP, Transporte de produtos perigosos, Curso de condutores de produtos perigosos, Certificação MOPP online, Segurança no transporte de substâncias perigosas, Legislação MOPP, Curso de motorista MOPP, Senatran curso MOPP",
  },
  {
    id: 9,
    title: "CURSO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE COLETIVO",
    slug: "curso-para-condutores-de-veiculo-de-transporte-coletivo",
    banner: "/formacao-coletivo-de-passageiros.png",
    duration: "50h/a",
    teachers: [
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description:
        "O Curso de Transporte Coletivo de Passageiros, obrigatório pela legislação brasileira de trânsito, é destinado à formação de motoristas que precisam regularizar e aperfeiçoar suas habilidades como profissionais no transporte de pessoas. <br/><br/> O curso desenvolve motoristas para conduzirem transportes coletivos de maneira segura e eficaz.",
      see_how_title: "Como funciona o curso",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "/Condutores Transporte coletivo de passageiros.mp4",
      course_mockup: "/mockup-curso-transporte-coletivo.png",
    },
    content: `
       <div class="flex flex-col gap-3 mt-10">
     <strong class="text-title text-lg block">
        O QUE É O CURSO?
            </strong>
      
            <p class="text-title">
         O Curso de Condutor de Veículo de Transporte Coletivo de Passageiros, obrigatório pela legislação de trânsito, é destinado à formação de motoristas que precisam qualificar suas habilidades como profissionais no transporte de pessoas. O curso desenvolve motoristas para conduzirem transportes coletivos de passageiros de maneira segura e eficaz.
            </p>
      </div>

              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
            ONDE PODEREI TRABALHAR?
            </strong>
            
            <p class="text-title">
          Após a conclusão do curso, você estará habilitado e regularizado como motorista de Transporte Coletivo de Passageiros, podendo atuar em diversas áreas, tais como:
            </p>
        
          
              <ul class="list-disc pl-5">
              <li>Ônibus rodoviários em todo o território nacional</li>
              <li>Transportes públicos urbanos, metropolitanos e áreas rurais</li>
              <li>Transportes de turismo e excursões</li>
              <li>Além de ampliar suas oportunidades no mercado de trabalho, você poderá atuar como motorista autônomo.</li>                 
              </ul>
                   </div>
                 
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
               VANTAGENS DE FAZER O CURSO ONLINE
                </strong>

              

                <p class="text-title">
           As vantagens do curso online incluem:
            </p>
                     <ul class="list-disc pl-5">
              <li>Certificado Válido: Reconhecido pelos órgãos competentes, assim como no curso presencial.</li>
              <li>Comodidade: Estude no conforto da sua casa ou onde preferir.</li>
              <li>Flexibilidade: Concilie os estudos com sua agenda pessoal e profissional, acessando o conteúdo sempre que precisar.</li>
              <li>Economia: Sem gastos com deslocamento, lanches ou taxas extras.</li>                 
              </ul>
           
            </div>

            <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
      SOBRE A LEGISLAÇÃO
            </strong>
           
            <p class="text-title">
         O curso é totalmente online e regulamentado pelo SENATRAN, conforme a resolução 789, e a plataforma online é homologada pelas normas da portaria 1.152.

            </p>
            </div>


            <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>


                     <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
               ACESSO AOS MÓDULOS
                </strong>


                <p class="text-title">
          O curso é completo e de fácil entendimento, abrangendo os seguintes módulos:
            </p>
                     <ul class="list-disc pl-5">
              <li>Módulo 1 – 10h aula: Legislação de Trânsito</li>
              <li>Módulo 2 – 15h aula: Direção Defensiva</li>
              <li>Módulo 3 – 10h aula: Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social</li>
              <li>Módulo 4 – 15h aula: Relacionamento Interpessoal</li>                 
              </ul>
           
            </div>

                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
         COMO SE MATRICULAR
                </strong>


                <p class="text-title">
         Para se matricular, você precisa:
            </p>
                     <ul class="list-disc pl-5">
              <li>Ser maior de 21 anos</li>
              <li>Possuir habilitação na categoria D</li>
              <li>Não estar cumprindo pena de suspensão do direito de dirigir, cassação da CNH</li>
              <li>Estar ciente e de acordo com a exigência do DETRAN e SENATRAN para a identificação por Reconhecimento Facial</li>                 
              <li>Estar ciente e de acordo com a resolução 928/22 para realização de exame teórico presencial no Detran após a conclusão do curso EADl</li>                 
              </ul>
           
            </div>

            <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
         
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>
                       
              </p>
            </div>
          
    `,
    tableData: {
      title: "Curso para condutores de veículo de transporte coletivo",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Relacionamento Interpessoal Coletivo",
      ],
      rows: [
        [
          "I - Sistema Nacional de Trânsito",
          "II - Normas Gerais de Circulação",
          "III - Vias e Documentos",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
          "VI - Crimes de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Conceitos de Relacionamento Interpessoal",
          "II - Atualização dos conhecimentos desenvolvidos no curso",
          "III - Relacionamento Interpessoal",
        ],
      ],
    },
    codigoCurso: 9,
    code: "9",
    amount: 490,
    image_url: "/COLETIVO.png",
    meta_tags:
      "Curso de Transporte Coletivo de Passageiros, Qualificação de motoristas de ônibus, Transporte coletivo habilitação, Curso online de transporte coletivo, Certificado de transporte coletivo Detran, SENATRAN regulamentação transporte coletivo, Direção defensiva, Curso de motorista de transporte público",
  },
  {
    id: 10,
    title: "CURSO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE ESCOLARES",
    slug: "curso-para-condutores-de-veiculo-de-transporte-de-escolares",
    banner: "/formacao-escolares.png",
    duration: "50h/a",
    teachers: [
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description:
        "O Curso de Transporte de Veículos Escolares é projetado para qualificar motoristas que desejam operar veículos utilizados no transporte de estudantes.<br/><br/> Este curso assegura que os motoristas desenvolvam as habilidades, conhecimentos e responsabilidades necessários para garantir a segurança dos alunos durante o trajeto de ida e volta à escola.",
      see_how_title: "Como funciona o curso",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "/Condutores de Transporte Escolar.mp4",
      course_mockup: "/mockup-curso-transporte-escolares.png",
    },
    content: `
   
          <div class="flex flex-col gap-3 mt-10">
            <strong class="text-title text-lg block">
            O QUE É O CURSO?
            </strong>
       
            <p class="text-title">
            O Curso de Transporte de Veículos Escolares é projetado para qualificar motoristas que desejam operar veículos utilizados no transporte de estudantes.<br/><br/> Este curso assegura que os motoristas desenvolvam as habilidades, conhecimentos e responsabilidades necessários para garantir a segurança dos alunos durante o trajeto de ida e volta à escola.
            </p>
            </div>

              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
            ONDE PODEREI TRABALHAR?
            </strong>
     
            <p class="text-title">
             Após a conclusão do curso, você estará habilitado e regularizado como motorista de Transporte de <b>Veículos Escolares</b>, podendo atuar em diversas áreas, como:
            </p>

              <ul class="list-disc pl-5">
              <li>Micro-ônibus para deslocamento de estudantes</li>
              <li>Transporte de vans para alunos de diversas faixas etárias</li>
              <li>Prestação de serviços para governos e prefeituras</li>
              <li>Prestação de serviços particulares</li>                 
              </ul>
            </div>
                        
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                  SOBRE A LEGISLAÇÃO
                </strong>

            
               <p class="text-title">
            O curso é totalmente online e regulamentado pelo <b>SENATRAN</b>, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.
            </p>
            </div>


            <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>

            <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
         
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>
                           
              </p>
            </div>
          
    `,
    tableData: {
      title: "Curso para condutores de veículo de transporte de escolares",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Relacionamento Interpessoal Transporte Escolar",
      ],
      rows: [
        [
          "I - Sistema Nacional de Trânsito",
          "II - Normas Gerais de Circulação",
          "III - Vias e Documentos",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
          "VI - Crimes de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Conceitos de Relacionamento Interpessoal",
          "II - Relacionamento Interpessoal Escolares",
          "III - Relacionamento Interpessoal",
        ],
      ],
    },
    codigoCurso: 10,
    code: "10",
    amount: 490,
    image_url: "/ESCOLAR.png",
    meta_tags:
      "Curso de Transporte de Veículos Escolares, Qualificação de motoristas escolares, Transporte escolar seguro, Micro-ônibus escolar habilitação, Van escolar qualificação, Certificado de transporte escolar Detran, Curso online de transporte escolar, SENATRAN regulamentação transporte escolar",
  },
  {
    id: 11,
    title: "CURSO PARA CONDUTORES DE VEÍCULO DE TRANSPORTE DE EMERGÊNCIA",
    slug: "curso-para-condutores-de-veiculo-de-transporte-de-emergencia",
    banner: "/formacao-emergencia.png",
    duration: "50h/a",
    teachers: [
      {
        id: 1,
        name: "Ordeli Savedra Gomes",
        resume:
          "Ordeli Savedra Gomes é Tenente Coronel da Reserva da Brigada Militar/RS e especialista em Segurança Pública pela PUCRS, 1º lugar (2008); bacharel em Direito pela Universidade de Santa Cruz do Sul – UNISC (2002). Pós-graduando em Gestão e Legislação de Trânsito pela W’Pós de Brasília. Professor de Legislação de Trânsito nos cursos de formação de instrutores de trânsito dos Centros de Formação de Condutores do DETRAN/UNISC desde 1997 e nos cursos de Especialização em Gestão de Trânsito e Transporte e Psicologia no Trânsito na Faculdade Dom Bosco de Porto Alegre.",
        image_file_name: "WhatsApp_Image_2021-01-26_at_14.56.50.jpeg",
        image: "/ordeli.png",
      },
    ],
    page_content: {
      title: "A qualificação oficinal para motoristas",
      short_description:
        "O Curso de Transporte de Veículos de Emergência é uma formação destinada a pessoas que desejam trabalhar conduzindo veículos de socorro, como ambulâncias, carros de salvamento e motos de apoio, tanto no setor privado quanto no público.<br/><br/> Também se destina aos condutores dos demais veículos de Emergência elencados no Inc. VII, art. 29, do Código de Trânsito Brasileiro.",
      see_how_title: "Como funciona o curso",
      see_how_description:
        "O curso é totalmente online e regulamentado pelo SENATRAN, de acordo com a resolução 789, e a plataforma online é homologada conforme as normas da portaria 1.152.",
      course_video: "/Curso condutores de transp de emergência 2.mp4",
      course_mockup: "/mockup-curso-transporte-emergencia.png",
    },
    content: `

      <div class="flex flex-col gap-3 mt-10">
          <strong class="text-title text-lg block">
       O QUE É O CURSO?
            </strong>
        
             <p class="text-title">
       O Curso de Transporte de Veículos de Emergência é uma formação destinada a pessoas que desejam trabalhar conduzindo veículos de socorro, como ambulâncias, carros de salvamento e motos de apoio, tanto no setor privado quanto no público. Também se destina aos condutores dos demais veículos de Emergência elencados no Inc. VII, art. 29, do Código de Trânsito Brasileiro.
            </p>
      </div>

              <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
            ONDE PODEREI TRABALHAR?
            </strong>
      
            <p class="text-title">
        Após concluir o curso, você estará habilitado e regularizado como motorista de Veículos de Serviços de Emergência, podendo atuar conduzindo:
            </p>
        
          
              <ul class="list-disc pl-5">
              <li>Veículos destinados ao socorro de incêndio e salvamento</li>
              <li>Ambulâncias de urgência e emergência</li>
              <li>Motos de apoio das unidades de saúde</li>           
              </ul>
              
              </div>
                 
            
                 <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
              QUAIS AS VANTAGENS DE FAZER O CURSO ONLINE?
                </strong>


                <p class="text-title">
          O curso online oferece diversas vantagens:
            </p>
              <ul class="list-disc pl-5">
              <li>Certificado Válido: Reconhecido pelos órgãos competentes, assim como o curso presencial.</li>
              <li>Comodidade: Estude no conforto da sua casa ou de qualquer outro lugar.</li>
              <li>Flexibilidade: Concilie os estudos com sua agenda, acessando o conteúdo sempre que precisar.</li>
              <li>Economia: Sem gastos extras com deslocamento, alimentação ou taxas adicionais.</li>                 
              </ul>
           
            </div>

             <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
      QUAIS CONTEÚDOS VOCÊ TERÁ ACESSO?
            </strong>
          
            <p class="text-title">
        O Curso de Condutor de Veículos de Emergência se divide em dois tipos:
            </p>
            
     <ul class="list-disc pl-5">
              <li>Curso de Formação: 50 horas de aula</li>
              <li>Curso de Atualização: 16 horas de aula</li>
                     
              </ul>

            </div>

          
      <div class="flex flex-col gap-3 mt-5">
                 <strong class="text-title text-lg block">
      O QUE EU PRECISO PARA ME MATRICULAR?
            </strong>
      
            <p class="text-title">
        Para se matricular, você precisa:
            </p>
            
     <ul class="list-disc pl-5">
              <li>Ter pelo menos 21 anos</li>
              <li>Possuir uma carteira de habilitação válida no mínimo na categoria "B"</li>
              <li>Não ter cometido nenhuma infração grave ou gravíssima nos últimos 12 meses e não estar com a CNH cassada ou suspensa</li>
              <li>Estar ciente da resolução 928/22, que exige realização de exame teórico presencial no Detran após a conclusão do curso EAD</li>
                     
              </ul>

            </div>

              <div class="flex flex-col gap-3 mt-5">
                <strong class="text-title text-lg block">
                SOBRE A LEGISLAÇÃO
                </strong>

            
               <p class="text-title">
        O curso é na modalidade EAD, regulamentado pela resolução 789/2020 do CONTRAN e autorizado pela Senatran.
            </p>
            </div>

            <div class="flex flex-col gap-3">
                <strong class="text-title text-lg block">
                CERTIFICAÇÃO E VALIDADE
                </strong>

          
            
               <p class="text-title">
         O certificado emitido é integrado ao <b>Detran</b> e possui validade de 5 anos em todo o território nacional.
            </p>
            </div>

        <div class="flex flex-col gap-3 mt-5">
              <strong class="text-title text-lg block">
              OS MAIORES BENEFÍCIOS PARA VOCÊ:
              </strong>
          
       
              <ul class="list-disc pl-6">
                <li>Baixe nossa apostila em PDF e estude onde quiser!</li>
                <li>Explore vídeos explicativos e aprenda no seu ritmo!</li>
                <li>Faça anotações durante as aulas e consulte quando precisar!</li>
                <li>Plataforma de estudos está disponível 24h online, garantindo acesso a qualquer hora.</li>
                <li>Veja questões comentadas no nosso canal do YouTube!</li>
                <li>Suporte humanizado e qualificado, disponível das 7h30 às 23h para atender todas as suas necessidades;</li>
              </ul>
                   
              </p>
            </div>  
          
    `,
    tableData: {
      title: "Curso para condutores de veículo de transporte de emergência",
      headers: [
        "Legislação de Trânsito",
        "Direção Defensiva",
        "Importância das Noções de Primeiros Socorros",
        "Relacionamento Interpessoal Transporte Escolar",
      ],
      rows: [
        [
          "I - Sistema Nacional de Trânsito",
          "II - Normas Gerais de Circulação",
          "III - Vias e Documentos",
          "IV - Sinalização",
          "V - Infrações de Trânsito",
          "VI - Crimes de Trânsito",
        ],
        [
          "I - Direção Defensiva",
          "II - Condições Adversas",
          "III - Como evitar sinistro",
          "IV - Cuidados com os demais usuários da via",
          "V - Elementos da Direção Defensiva",
        ],
        [
          "I - Importância dos Primeiros Socorros",
          "II - Verificação das Condições Gerais da Vítima",
          "III - Outros Agravantes",
          "IV - Conduta Correta ao Prestar Socorro",
          "V - Noções de Primeiros Socorros, Respeito ao Meio Ambiente e Convívio Social",
          "VI - Ao se Deparar com um Sinistro - Resumo",
        ],
        [
          "I - Conceitos de Relacionamento Interpessoal",
          "II - Relacionamento Interpessoal Emergência",
          "III - Relacionamento Interpessoal",
        ],
      ],
    },
    codigoCurso: 11,
    code: "11",
    amount: 490,
    image_url: "/EMERGÊNCIA.png",
    meta_tags:
      "Curso de Transporte de Veículos de Emergência, Formação de motoristas de socorro, Transporte de veículos de emergência online, Certificação motorista de emergência, Curso de condução de ambulâncias, Curso EAD veículos de socorro, Legislação curso de emergência Senatran",
  },
  {
    id: 12,
    title: "CURSO DE TESTE",
    slug: "curso-de-teste",
    banner: "/banner-reciclagem.png",
    duration: "30h/a",
    teachers: [
      {
        id: 2,
        name: "Josimar Amaral",
        resume:
          "Especialista em Direito, Educação e Segurança no Trânsito; Especialista em Gestão de Trânsito, Especialista em Logística e Transportes; Gestor de Recursos Humanos; Coachintegral Sistêmico; Autor do Livro Processo Administrativo De Trânsito, 1 ª ED, 2018, Editora Juruá/PR.",
        image_file_name: "WhatsApp_Image_2021-02-22_at_01.13.49.jpeg",
        image: "/josimar.png",
      },
    ],
    page_content: {
      title: "A solução ideal para reabilitação e segurança no trânsito",
      short_description: `<p>
      
      </p>`,
      see_how_title: "Como funciona o curso de reciclagem",
      see_how_description:
        "O processo começa com a notificação da penalidade de Suspensão do Direito de Dirigir ao condutor. O motorista precisa cumprir a penalidade e durante o período de suspensão realizar o Curso de Reciclagem e a respectiva avaliação. A prova possui 30 (trinta) questões e o condutor deve acertar ao menos 70% (setenta por cento) para ser aprovado.",
      course_video: "/video-reciclagem.mp4",
      course_mockup: "/mockup.png",
    },
    content: `
       <div class="flex flex-col gap-3">
         
            </div>
            
    `,
    tableData: {
      title: "Reciclagem para Condutores Infratores",
      headers: [],
      rows: [[]],
    },
    codigoCurso: 12,
    code: "curso-de-teste",
    amount: 1,
    image_url: "/RECICLAGEM.png",
    meta_tags:
      "Curso de reciclagem para condutores infratores, Segurança no trânsito, Direção defensiva, Suspensão da CNH, Regras de trânsito, Curso de reciclagem de motoristas, Primeiros socorros no trânsito, Reabilitação de motoristas",
  },
];
export async function GET(_req: NextRequest) {
  try {
    return NextResponse.json({ courses }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Was not possible to resolve the request" },
      { status: 400 }
    );
  }
}
