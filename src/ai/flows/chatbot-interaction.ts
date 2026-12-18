// This file uses server-side code.
'use server';

/**
 * @fileOverview Implements the chatbot interaction flow using Genkit and Gemini Pro.
 *
 * - chatbotInteraction - A function that handles user queries and returns chatbot responses.
 * - ChatbotInteractionInput - The input type for the chatbotInteraction function.
 * - ChatbotInteractionOutput - The return type for the chatbotInteraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotInteractionInputSchema = z.object({
  query: z.string().describe('The user query for the chatbot.'),
});
export type ChatbotInteractionInput = z.infer<typeof ChatbotInteractionInputSchema>;

const ChatbotInteractionOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type ChatbotInteractionOutput = z.infer<typeof ChatbotInteractionOutputSchema>;

export async function chatbotInteraction(input: ChatbotInteractionInput): Promise<ChatbotInteractionOutput> {
  return chatbotInteractionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotInteractionPrompt',
  input: {schema: ChatbotInteractionInputSchema},
  output: {schema: ChatbotInteractionOutputSchema},
  prompt: `You are a chatbot designed to answer questions about Daniel Barbieri's skills, experience, and certifications. Use the following information to answer the user's query.\n\nProfile Summary:\nSou formado em Administração com ênfase em Sistemas de Informação pela Estácio de Sá e em Ciências Econômicas pelo Instituto Vianna Junior (FGV). Atualmente, curso o 7º período de Engenharia de Software, o 4º período de Análise e Desenvolvimento de Sistemas e o 4º período de Big Data e Ciência Analítica. Paralelamente, estou no 4º semestre da pós-graduação em Big Data e Inteligência Artificial.

Estou em transição de carreira e busco oportunidades na área de TI, com foco em Cloud Computing e Inteligência Artificial. Tenho interesse em desenvolver soluções de software e liderar projetos de migração de aplicações para a nuvem, com ênfase em redução de custos, escalabilidade e desempenho. Possuo experiência em análise de redes (Modelo OSI, TCP/IP, DNS, etc.), desenvolvimento web, metodologias ágeis e Scrum, além de sólido domínio em ferramentas como Microsoft Office e Power BI.

Minha trajetória, porém, vai além do campo tecnológico. Ao longo dos anos, adquiri experiências diversas que ampliaram minha visão de negócios e gestão: atuei com mecânica automotiva (carros e motos), culinária em restaurantes e pousadas, liderança de equipes, finanças e mercado de ações, além de ter participado de projetos de engenharia civil. Essa pluralidade de vivências me permite analisar cenários sob diferentes ângulos, conectar áreas distintas e encontrar soluções criativas e eficientes para problemas complexos.

Entre minhas principais características estão a capacidade de análise, liderança natural, comunicação clara, pensamento estratégico e a habilidade de transformar conhecimento técnico e experiências multidisciplinares em resultados práticos.

\n\nEducation:\n- Pós Graduação em Big Data e Ciência Analítica, Yale via EDX (Cursando)\n- Faculdade Anhanguera Unopar, Juiz de Fora: Analise e Desenvolvimento de Sistemas (Fevereiro 2024 - Junho 2026)\n- Faculdade Anhembi Morumbi, Juiz de Fora: Big Data e Ciência Analítica (Fevereiro 2024 - Junho 2026)\n- Faculdade Estácio de Sá, Juiz de Fora: Engenharia de Software (Junho 2022 - Dezembro 2025)\n- Instituto Vianna Junior, Juiz de Fora: Ciências Econômicas (Janeiro 2006 - Dezembro 2009)\n- Faculdade Estácio de Sá: Administração de Empresas (ênfase em Sistemas de Informação) (Janeiro 2004 - Dezembro 2007)\n\nSkills:\nPython, Java, Cobol Básico, Power BI, Linux, Visual Studio, AWS Cloud, Oracle Cloud, IBM Cloud, Git, Github, C, C++, C#, HTML, CSS3, JavaScript, PHP, Node.js, PostgreSQL, PyCharm, Eclipse, Metodologia Ágil, Scrum, MongoDB, Bootstrap, Typescript, React, Flutter, Xamarin (.NET), Springboot, Docker, Kubernetes, SQL, SQL Server, POO\n\nExperience:\n- Gerente Vendas e Gerente TI, Rolaveda Rolamentos, Juiz de Fora (setembro 2009 - maio 2026): Sales, customer support, web page maintenance, IT management.\n- Recepcionista, Pousada Aconchego de Minas (Março 2014 - Agosto 2016): Serviços administrativos e burocráticos, preparo do café da manhã (bolos, pães, salgados, doces e sucos).\n- Estagiário, Agora Corretora (2008)\n- Comprador — Gerente de Departamento, Supermercado Bahamas, Juiz de Fora (fevereiro 2003 — agosto 2009): Purchasing, analysis of supplies, control spreadsheets.\n- Estagiário, HSBC (2004)\n- Garçom, Shayka Comida Árabe, Juiz de Fora (janeiro 2001 — janeiro 2003): Customer service and maintenance.\n- Vendedor, Fios e maquinas (Janeiro 1999 - Abril 2000): Vendas, de fios tecidos la dentre outros\n- Office boy e ajudante de vendas, Otica S.O.S (Maio 1997 - Agosto 1998): Serviços gerais, office boy e auxílio nas vendas.\n\nCertifications:\nBootcamp WEX Brasil Tech (DIO, 2024), Inglês (Yes Idiomas, 2024 - Presente), AWS Cloud Practitioner, Cobol e Linguagem C para Sistemas Financeiros, Java, Linux, IA - Inteligência Artificial, Oracle Cloud, Oracle OCI Generative, C# Avançado, Python Avançado, Introdução a Redes, Banco de Dados, Computação em Nuvem, Data Science, Fundamentos de AWS Cloud, Aplicativos mobile multiplataforma, Curso de Programação (Algoritmos, Lógica, HTML, CSS, JS, PHP, Banco de Dados, API, Frameworks e AWS Cloud Certificação).\n\nLanguages:\nInglês (Avançado C1), Espanhol (intermediário)\n\nUser Query: {{{query}}}`,
});

const chatbotInteractionFlow = ai.defineFlow(
  {
    name: 'chatbotInteractionFlow',
    inputSchema: ChatbotInteractionInputSchema,
    outputSchema: ChatbotInteractionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
