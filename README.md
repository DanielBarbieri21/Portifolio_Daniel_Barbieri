# Portfólio de Adailton Daniel Oliveira Barbieri

Este é o repositório do meu portfólio pessoal, uma aplicação web moderna e interativa construída para apresentar minhas habilidades, projetos e trajetória profissional. O projeto foi desenvolvido com as tecnologias mais recentes do ecossistema Next.js e integra funcionalidades de Inteligência Artificial para criar uma experiência única para os visitantes.

## ✨ Features

- **Design Responsivo**: Totalmente adaptável para visualização em desktops, tablets e dispositivos móveis.
- **Seções Detalhadas**: Apresenta informações sobre mim, minhas habilidades (skills), projetos, experiência profissional, formação acadêmica e certificações.
- **Chatbot com IA**: Um assistente virtual treinado para responder perguntas sobre meu perfil, utilizando o modelo Gemini do Google.
- **Resumo de Currículo com IA**: Uma ferramenta interativa que permite a recrutadores e visitantes gerarem um resumo do meu currículo focado em habilidades ou experiências específicas.
- **Tema Claro e Escuro**: Um alternador de tema para melhorar a experiência de visualização do usuário.

## 🚀 Tecnologias Utilizadas

- **Framework**: [Next.js](https://nextjs.org/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI**: [Shadcn/ui](https://ui.shadcn.com/)
- **Inteligência Artificial**: [Google AI (Genkit)](https://firebase.google.com/docs/genkit)
- **Ícones**: [Lucide React](https://lucide.dev/)

## 🛠️ Como Executar o Projeto Localmente

Siga os passos abaixo para configurar e executar o projeto em seu ambiente de desenvolvimento.

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- `npm` ou `yarn`

### 1. Clone o Repositório

```bash
git clone <URL_DO_SEU_REPOSITORIO>
cd <NOME_DO_DIRETORIO>
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure as Variáveis de Ambiente

Para que as funcionalidades de Inteligência Artificial (Chatbot e Resumo) funcionem, você precisa de uma chave de API do Google AI Studio.

1.  Crie um arquivo chamado `.env.local` na raiz do projeto.
2.  Adicione a seguinte linha ao arquivo, substituindo `<SUA_CHAVE_API>` pela sua chave:

```env
GEMINI_API_KEY=<SUA_CHAVE_API>
```

> Você pode obter uma chave de API gratuitamente no [Google AI Studio](https://aistudio.google.com/).

### 4. Execute o Servidor de Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:9002](http://localhost:9002) em seu navegador para ver o resultado.

## ☁️ Deploy

Este projeto está pronto para ser publicado em qualquer plataforma que suporte aplicações Next.js, como:

- [Vercel](https://vercel.com/) (recomendado pela integração otimizada com Next.js)
- [Netlify](https://www.netlify.com/)

---

🛠️ **Software desenvolvido por Daniel Barbieri**  
Engenheiro de Software | Full Stack Developer  

Código construído com foco em eficiência, organização, escalabilidade e boas práticas de desenvolvimento.

🌐 GitHub: https://github.com/DanielBarbieri21  
💼 LinkedIn: https://www.linkedin.com/in/daniel-barbieri-4990462a/

---


