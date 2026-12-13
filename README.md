# [Organiza+ IFAP]

> **Template Base PWA — Curso de Desenvolvimento de Apps (IFAP)**  
> Substitua os campos entre `[colchetes]` pelas informações reais do seu projeto antes de publicar e enviar para o registro no INPI.

---

## 1. Descrição Funcional

- **Problema Resolvido:** `[O Organiza+ IFAP busca ajudar estudantes do IFAP que enfrentam dificuldades para organizar suas atividades escolares, lembrar de prazos e acompanhar seus compromissos. Por meio de ferramentas de organização e recursos de gamificação, o aplicativo facilita o acompanhamento das responsabilidades escolares e incentiva uma rotina de estudos mais organizada.]`
- **Público-Alvo:** `[Dicentes do IFAP]`
- **Principais Funcionalidades:** `[O Organiza+ IFAP permite organizar tarefas, deveres, atividades e eventos escolares em um só lugar. O aplicativo conta com sistema de pontuação (XP), ranking, conquistas, desafios e personalização do perfil, incentivando os estudantes a desenvolverem hábitos de organização, autonomia e responsabilidade..]`
  - Cadastro de contas, login local e tela de **Perfil** editável (`localStorage`);
  - Listagem dinâmica de registros de tarefas e eventos;
  - Cadastro de novos itens com persistência local (`localStorage`);
  - Visualização detalhada em modal e exclusão segura;
  - Interface responsiva Mobile-First instalável na tela inicial do celular (PWA).

> **Conta de demonstração inclusa:** `aluno@ifap.edu.br` | Senha: `123456` *(autenticação local para fins didáticos e prototipagem)*.

---

## 2. Link do Aplicativo Online

**Acesse o aplicativo funcionando:** `[https://r4iol.github.io/Organiza-Mais/]`

---

## 3. Tecnologias Utilizadas

- **HTML5** semântico (estrutura das telas, formulários e modal);
- **CSS3** (estilização responsiva Mobile-First e variáveis globais de tema);
- **JavaScript (ES6+)** puro (manipulação do DOM, CRUD completo e persistência em `localStorage`);
- **PWA (Progressive Web App)** com `manifest.json` e Service Worker (`sw.js`) em estratégia *Network-First*.

---

## 4. Ficha Técnica para Registro no INPI (e-Software)

Preencha esta tabela com os dados oficiais do projeto para compor o dossiê de **Registro de Programa de Computador no INPI**:

| Campo | Informação |
| :--- | :--- |
| **Título do Programa** | `[Organiza+ IFAP]` |
| **Linguagens de Programação** | `HTML5`, `CSS3`, `JavaScript` |
| **Tipo de Programa** | `[Aplicativo]` |
| **Campo de Aplicação** | `[Educação / Tecnologia]` |
| **Autores (Nome Completo)** | `[Gabriel Raiol Passo]`, `[Carlly Vanessa Pereira de Paiva]` |
| **Turma / Instituição** | `Curso de Desenvolvimento de Apps — Instituto Federal do Amapá (IFAP)` |
| **Titularidade** | `[Instituto Federal do Amapá (IFAP)]` |
| **Versão atual** | `V1.3.1` |
| **Data da Versão Final** | `[13/12/2026]` |
| **Algoritmo de Hash** | `SHA-512` |
| **Resumo Digital (Hash SHA-512)** | `[C457C04E81441CDD62E9538E5AAADA7C381864F922791DE73D222038D0F7B457006CEEDCE30BF3C98C13F2E93C9FD58A3F8222DDDB21F97AEEF76A03FCE4ABD4]` |

---

## 5. Como Executar Localmente

Este projeto **não precisa de instalação nem build**:

1. Baixe ou clone esta pasta no seu computador.
2. Dê um duplo clique no arquivo `index.html` (ou abra com a extensão **Live Server**).
3. Para testar a instalação como aplicativo no celular, publique no **GitHub Pages** seguindo o arquivo [GUIA_ALUNO_DEPLOY_INPI.md](./GUIA_ALUNO_DEPLOY_INPI.md).
