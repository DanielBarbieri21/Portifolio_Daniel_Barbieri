import type { Icon } from "lucide-react";
import { Award, BookOpen, Building, GraduationCap, HardHat, HeartHandshake, Puzzle, Dumbbell, Dog, Footprints, Tv, Languages, Briefcase, BedDouble, Ship, Target, ShoppingCart, BrainCircuit, Library, PackageCheck, FolderGit2 } from "lucide-react";

export const profile = {
  name: "Adailton Daniel Oliveira Barbieri",
  email: "dibarbieri21@gmail.com",
  phone: "(32) 99118-6728",
  address: "Teixeiras, Juiz de Fora, MG",
  photo: "/profile.jpg",
  objective: "Sou formado em Administração com ênfase em Sistemas de Informação pela Estácio de Sá e em Ciências Econômicas pelo Instituto Vianna Junior (FGV). Atualmente, curso o 7º período de Engenharia de Software, o 4º período de Análise e Desenvolvimento de Sistemas e o 4º período de Big Data e Ciência Analítica. Paralelamente, estou no 4º semestre da pós-graduação em Big Data e Inteligência Artificial.\n\nEstou em transição de carreira e busco oportunidades na área de TI, com foco em Cloud Computing e Inteligência Artificial. Tenho interesse em desenvolver soluções de software e liderar projetos de migração de aplicações para a nuvem, com ênfase em redução de custos, escalabilidade e desempenho. Possuo experiência em análise de redes (Modelo OSI, TCP/IP, DNS, etc.), desenvolvimento web, metodologias ágeis e Scrum, além de sólido domínio em ferramentas como Microsoft Office e Power BI.\n\nMinha trajetória, porém, vai além do campo tecnológico. Ao longo dos anos, adquiri experiências diversas que ampliaram minha visão de negócios e gestão: atuei com mecânica automotiva (carros e motos), culinária em restaurantes e pousadas, liderança de equipes, finanças e mercado de ações, além de ter participado de projetos de engenharia civil. Essa pluralidade de vivências me permite analisar cenários sob diferentes ângulos, conectar áreas distintas e encontrar soluções criativas e eficientes para problemas complexos.\n\nEntre minhas principais características estão a capacidade de análise, liderança natural, comunicação clara, pensamento estratégico e a habilidade de transformar conhecimento técnico e experiências multidisciplinares em resultados práticos.",
  linkedin: "https://www.linkedin.com/in/daniel-barbieri-4990462a",
  github: "https://github.com/danielbarbieri21",
};

export const education = [
  {
    degree: "Pós Graduação em Big Data e Ciência Analítica",
    institution: "Yale via EDX",
    period: "Cursando",
    icon: GraduationCap,
  },
  {
    degree: "Analise e Desenvolvimento de Sistemas",
    institution: "Faculdade Anhanguera Unopar, Juiz de Fora",
    period: "Fevereiro 2024 — Junho 2026",
    icon: GraduationCap,
  },
  {
    degree: "Big Data e Ciência Analítica",
    institution: "Faculdade Anhembi Morumbi, Juiz de Fora",
    period: "Fevereiro 2024 — Junho 2026",
    icon: GraduationCap,
  },
  {
    degree: "Engenharia de Software",
    institution: "Faculdade Estácio de Sá, Juiz de Fora",
    period: "Junho 2022 — Dezembro 2025",
    icon: GraduationCap,
  },
  {
    degree: "Ciências Econômicas",
    institution: "Instituto Vianna Junior, Juiz de Fora",
    period: "Janeiro 2006 — Dezembro 2009",
    icon: GraduationCap,
  },
  {
    degree: "Administração de Empresas (ênfase em Sistemas de Informação)",
    institution: "Faculdade Estácio de Sá",
    period: "Janeiro 2004 — Dezembro 2007",
    icon: GraduationCap,
  },
];

export const skills = [
  "Python", "Java", "Cobol Básico", "Power BI", "Linux", "Visual Studio",
  "AWS Cloud", "Oracle Cloud", "Oracle OCI Generative", "IBM Cloud", "Git",
  "Github", "C", "C++", "C#", "HTML", "CSS3", "JavaScript", "PHP",
  "Node.js", "PostgreSQL", "PyCharm", "Eclipse", "Metodologia Ágil",
  "Scrum", "MongoDB", "Bootstrap", "Typescript", "React", "Flutter",
  "Xamarin (.NET)", "Springboot", "Docker", "Kubernetes", "SQL", "SQL Server", "POO"
];

export const experience = [
    {
        role: "Gerente Vendas e Gerente TI",
        company: "Rolaveda Rolamentos, Juiz de Fora",
        period: "Setembro 2009 - Maio 2026",
        description: [
            "Vendas, suporte ao cliente e treinamento de pessoal no ramo de autopeças, com conhecimento em mecânica de automóveis.",
            "Manutenção de páginas web, redes sociais e sistemas.",
            "Responsável pela área de TI, servidores e Desktops.",
        ],
        icon: Briefcase,
    },
    {
      role: "Recepcionista",
      company: "Pousada Aconchego de Minas",
      period: "Março 2014 - Agosto 2016",
      description: ["Serviços administrativos e burocráticos, preparo do café da manhã (bolos, pães, salgados, doces e sucos)."],
      icon: BedDouble,
    },
    {
      role: "Estagiário",
      company: "Agora Corretora",
      period: "2008",
      description: ["Estágio (serviço fora de carteira)."],
      icon: Briefcase,
    },
    {
        role: "Comprador — Gerente de Departamento",
        company: "Supermercado Bahamas, Juiz de Fora",
        period: "Fevereiro 2003 — Agosto 2009",
        description: [
            "Gerência de compras, análise de insumos e planilhas de controle para manutenção e expansão de novas unidades.",
        ],
        icon: Building,
    },
    {
      role: "Estagiário",
      company: "HSBC",
      period: "2004",
      description: ["Estágio (serviço fora de carteira)."],
      icon: Briefcase,
    },
    {
        role: "Garçom",
        company: "Shayka Comida Árabe, Juiz de Fora",
        period: "Janeiro 2001 — Janeiro 2003",
        description: [
            "Atendimento ao cliente e atividades de manutenção.",
        ],
        icon: HeartHandshake,
    },
    {
      role: "Vendedor",
      company: "Fios e maquinas",
      period: "Janeiro 1999 - Abril 2000",
      description: ["Vendas, de fios tecidos la dentre outros"],
      icon: Briefcase,
    },
    {
      role: "Office boy e ajudante de vendas",
      company: "Otica S.O.S",
      period: "Maio 1997 - Agosto 1998",
      description: ["Serviços gerais, office boy e auxílio nas vendas."],
      icon: Briefcase,
    },
];

export const certifications = [
  { name: "Bootcamp WEX Brasil Tech", issuer: "DIO", year: "2024", icon: Award, description: "39 cursos, 8 desafios de projeto e 2 desafios de código em C#, .NET, Git, GitHub, POO, SQL, SQL Server, MongoDB, Docker, Kubernetes e Cloud." },
  { name: "Inglês", issuer: "Yes Idiomas", year: "2024 - Presente", icon: Award, description: "Cursando o 4º módulo de 6." },
  { name: "AWS Cloud Practitioner", issuer: "AWS", year: "2024", icon: Award },
  { name: "Cobol e Linguagem C para Sistemas Financeiros", issuer: "Estácio de Sá", year: "2007", icon: Award },
  { name: "Java", issuer: "Fundação Bradesco", year: "2022", icon: Award },
  { name: "Linux", issuer: "Udemy", year: "2023", icon: Award },
  { name: "IA - Inteligência Artificial", issuer: "Mastertech - IBM", year: "2024", icon: Award },
  { name: "Oracle Cloud", issuer: "Oracle University", year: "2024", icon: Award },
  { name: "Oracle OCI Generative", issuer: "Oracle University", year: "2024", icon: Award },
  { name: "C# Avançado", issuer: "Fundação Bradesco", year: "2022", icon: Award },
  { name: "Python Avançado", issuer: "Fundação Bradesco", year: "2022", icon: Award },
  { name: "Introdução a Redes", issuer: "Fundação Bradesco", year: "2023", icon: Award },
  { name: "Banco de Dados", issuer: "ADA Tech", year: "2023", icon: Award },
  { name: "Computação em Nuvem", issuer: "Senai/SC", year: "2023", icon: Award },
  { name: "Data Science", issuer: "Senai/SC", year: "2023", icon: Award },
  { name: "Fundamentos de AWS Cloud", issuer: "Escola da Nuvem", year: "2023-2024", icon: Award },
  { name: "Aplicativos mobile multiplataforma", issuer: "Cosmos-Unopar", year: "2024 (em andamento)", icon: Award },
  { name: "Curso de Programação", issuer: "Proz Educação", year: "2023-2024", icon: Award },
];

export const projects = [
  {
    name: "Sistema de Compras em Java",
    description: "Sistema de gestão de compras para controle de estoque e fornecedores.",
    link: "https://github.com/DanielBarbieri21/Sistema_Compras_Java",
    icon: ShoppingCart,
    inUse: true,
  },
  {
    name: "Jogo Batalha Naval",
    description: "Implementação do clássico jogo de batalha naval em Python.",
    link: "https://github.com/DanielBarbieri21/Jogo_Batalha_Naval",
    icon: Ship,
  },
  {
    name: "Treinador para Lotofácil",
    description: "Ferramenta para analisar e treinar combinações de números para a loteria.",
    link: "https://github.com/DanielBarbieri21/Treino_numeros_lotafacil",
    icon: Target,
  },
  {
    name: "Desafio de Machine Learning",
    description: "Repositório com soluções para um desafio de Machine Learning.",
    link: "https://github.com/DanielBarbieri21/ML-Challenge",
    icon: BrainCircuit,
  },
  {
    name: "Sistema de Compras",
    description: "Versão inicial de um sistema de compras com funcionalidades básicas.",
    link: "https://github.com/DanielBarbieri21/Sistema_Compras",
    icon: PackageCheck,
  },
  {
    name: "Biblioteca da Igreja",
    description: "Sistema para gerenciamento do acervo de uma biblioteca de igreja.",
    link: "https://github.com/DanielBarbieri21/Biblioteca_Igreja",
    icon: Library,
  },
];


export const languages = [
    { name: "Inglês", level: "Avançado C1", icon: Languages },
    { name: "Espanhol", level: "Intermediário", icon: Languages }
];

export const hobbies = [
    { name: "Jogar xadrez", icon: Puzzle },
    { name: "Assistir séries", icon: Tv },
    { name: "Academia", icon: Dumbbell },
    { name: "Estudar", icon: BookOpen },
    { name: "Passear com o cão", icon: Dog },
    { name: "Correr", icon: Footprints },
];

    