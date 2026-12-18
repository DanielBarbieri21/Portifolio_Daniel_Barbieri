'use server';
/**
 * @fileOverview Provides a summarized view of Daniel's resume based on user queries.
 *
 * - summarizeResume - A function that generates a summarized resume based on user input.
 * - ResumeSummaryInput - The input type for the summarizeResume function.
 * - ResumeSummaryOutput - The return type for the summarizeResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeSummaryInputSchema = z.object({
  query: z
    .string()
    .describe(
      'The query to use to summarize the resume.  For example, experience with React, or experience in the automotive industry.'
    ),
});
export type ResumeSummaryInput = z.infer<typeof ResumeSummaryInputSchema>;

const ResumeSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the resume based on the query.'),
});
export type ResumeSummaryOutput = z.infer<typeof ResumeSummaryOutputSchema>;

export async function summarizeResume(input: ResumeSummaryInput): Promise<ResumeSummaryOutput> {
  return summarizeResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeResumePrompt',
  input: {schema: ResumeSummaryInputSchema},
  output: {schema: ResumeSummaryOutputSchema},
  prompt: `Você é um especialista em resumir currículos.

  Você receberá um currículo e uma consulta.

  Você deve resumir o currículo com base na consulta e retornar o resumo. Responda sempre em português do Brasil.

  Currículo:
  \n
  Adailton Daniel Oliveira Barbieri
  Linkedin
  Github
  Email(dibarbieri21@gmail.com)
  Telefone: (32) 99118-6728
  Endereço: Teixeiras, Juiz de Fora, MG
  
  Objetivo
  Sou formado em Administração com ênfase em Sistemas de Informação pela Estácio de Sá e em Ciências Econômicas pelo Instituto Vianna Junior (FGV). Atualmente, curso o 7º período de Engenharia de Software, o 4º período de Análise e Desenvolvimento de Sistemas e o 4º período de Big Data e Ciência Analítica. Paralelamente, estou no 4º semestre da pós-graduação em Big Data e Inteligência Artificial.

  Estou em transição de carreira e busco oportunidades na área de TI, com foco em Cloud Computing e Inteligência Artificial. Tenho interesse em desenvolver soluções de software e liderar projetos de migração de aplicações para a nuvem, com ênfase em redução de custos, escalabilidade e desempenho. Possuo experiência em análise de redes (Modelo OSI, TCP/IP, DNS, etc.), desenvolvimento web, metodologias ágeis e Scrum, além de sólido domínio em ferramentas como Microsoft Office e Power BI.

  Minha trajetória, porém, vai além do campo tecnológico. Ao longo dos anos, adquiri experiências diversas que ampliaram minha visão de negócios e gestão: atuei com mecânica automotiva (carros e motos), culinária em restaurantes e pousadas, liderança de equipes, finanças e mercado de ações, além de ter participado de projetos de engenharia civil. Essa pluralidade de vivências me permite analisar cenários sob diferentes ângulos, conectar áreas distintas e encontrar soluções criativas e eficientes para problemas complexos.

  Entre minhas principais características estão a capacidade de análise, liderança natural, comunicação clara, pensamento estratégico e a habilidade de transformar conhecimento técnico e experiências multidisciplinares em resultados práticos.

  Experiência Profissional
  Gerente Vendas e Gerente TI Rolaveda Rolamentos, Juiz de Fora (setembro 2009 - maio 2026) - • Vendas, suporte ao cliente e treinamento de pessoal no ramo de autopeças, com conhecimento em mecânica de automóveis. • Manutenção de páginas web, redes sociais e sistemas. • Responsável pela área de TI, servidores e Desktops.
  Recepcionista Pousada Aconchego de Minas (março 2014 a agosto de 2016) - • Serviços administrativos e burocráticos, preparo do café da manhã (bolos, pães, salgados, doces e sucos).
  Estagiário Agora Corretora (2008) - • Estágio (serviço fora de carteira).
  Comprador — Gerente de Departamento Supermercado Bahamas, Juiz de Fora (fevereiro 2003 — agosto 2009) - • Gerência de compras, análise de insumos e planilhas de controle para manutenção e expansão de novas unidades.
  Estagiário HSBC (2004) - • Estágio (serviço fora de carteira).
  Garçom Shayka Comida Árabe, Juiz de Fora (janeiro 2001 — janeiro 2003) - • Atendimento ao cliente e atividades de manutenção.
  Vendedor Fios e maquinas (janeiro 1999 - abril 2000) - • Vendas, de fios tecidos la dentre outros.
  Office boy e ajudante de vendas Otica S.O.S (maio 1997 a agosto 1998) - • Serviços gerais, office boy e auxílio nas vendas.

  Cursos e Certificações
  • Bootcamp WEX Brasil Tech – DIO (2024). C#, .NET, Git, GitHub, POO, SQL, SQL Server, MongoDB, Docker, Kubernetes e Cloud.
  • Inglês – Yes Idiomas (2024 - Presente). Cursando o 4º módulo de 6.
  • AWS Cloud Pratitioner – AWS (2024).
  • Cobol e Linguagem C para Sistemas Financeiros – Estácio de Sá (2007).
  • Java - Fundação Bradesco (novembro 2022 — dezembro 2022).
  • Linux - Udemy (novembro 2023 — dezembro 2023).
  • IA - Inteligência Artificial - Mastertech - IBM (Março 2024 — Julho 2024).
  • Oracle Cloud - Oracle University (Janeiro 2024 — Julho 2024).
  • Oracle OCI Generative - Oracle University (Março 2024 — Julho 2024).
  • C# Avançado - Fundação Bradesco (outubro 2022 — novembro 2022).
  • Python Avançado - Fundação Bradesco (novembro 2022 — dezembro 2022).
  • Introdução a Redes - Fundação Bradesco (janeiro 2023 — fevereiro 2023).
  • Banco de Dados, ADA Tech — (fevereiro 2023).
  • Computação em Nuvem - Senai/SC (julho 2023 —agosto 2023).
  • Data Science - Senai/SC (julho 2023 — agosto 2023).
  • Fundamentos de AWS Cloud, Escola da Nuvem — 2023 - 2024.
  • Aplicativos mobile multiplataforma, Cosmos-Unopar — Março 2024 (em andamento).
  • Curso de Programação (Algoritmos, Lógica, HTML, CSS, JS, PHP, Banco de Dados, API, Frameworks e AWS Cloud Certificação, Proz Educação — agosto 2023 - janeiro 2024.

  Conhecimentos em idiomas
  Inglês Avançado C1 para leitura e compreensão — (Cultura Inglesa — 1998 -2001 - Curso Yes - 2024).
  Espanhol intermediário para leitura e compreensão — (Ensino Médio 1997 -1999).

  Habilidades Técnicas
  Python
  Java
  Cobol Básico
  Power BI
  Linux
  Visual Studio
  AWS Cloud
  Oracle Cloud
  Oracle OCI Generetive
  IBM Cloud
  Git
  Github
  C
  C++
  C#
  HTML
  CSS3
  JavaScript
  PHP
  Node.js
  PostgreSQL
  PyCharm
  Eclipse
  Metodologia Ágil
  Scrum
  MongoDB
  Bootstrap
  Typescript
  React
  Flutter
  Xamarin (.NET)
  Springboot
  Docker
  Kubernetes
  SQL
  SQL Server
  POO

  Consulta: {{{query}}}
  `,
});

const summarizeResumeFlow = ai.defineFlow(
  {
    name: 'summarizeResumeFlow',
    inputSchema: ResumeSummaryInputSchema,
    outputSchema: ResumeSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
