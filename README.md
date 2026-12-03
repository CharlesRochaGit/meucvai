# Meu CV AI — Analisador Inteligente de Currículos

Aplicação web desenvolvida como parte de um desafio da **DIO**, com o objetivo de utilizar Inteligência Artificial para comparar currículos com descrições de vagas de emprego, identificar compatibilidades e auxiliar na criação de currículos otimizados para sistemas ATS (Applicant Tracking System).

O projeto permite que o usuário analise suas qualificações em relação a uma oportunidade profissional, identifique pontos fortes, encontre palavras-chave ausentes e gere uma versão otimizada do currículo, sempre preservando as informações e experiências reais do candidato.

## Acesse o projeto

- **Aplicação publicada:** https://meucvai.lovable.app/
- **Repositório GitHub:** https://github.com/CharlesRochaGit/meucvai

## Objetivo do projeto

Muitos candidatos encontram dificuldades para adaptar seus currículos às exigências das vagas de emprego. Além disso, diversos processos seletivos utilizam sistemas ATS para realizar uma triagem inicial dos currículos.

O Meu CV AI foi desenvolvido para facilitar esse processo, utilizando Inteligência Artificial para analisar a relação entre as experiências do candidato e os requisitos da vaga.

A proposta é oferecer uma ferramenta simples, acessível e intuitiva, que ajude profissionais de diferentes áreas a identificar oportunidades de melhoria em seus currículos.

## Funcionalidades

- **Importação de currículo:** permite inserir o currículo por texto ou importar arquivos PDF e DOCX.
- **Importação de vagas:** permite inserir a descrição da oportunidade por texto, link público ou imagens.
- **Leitura de imagens:** suporta múltiplas capturas de tela e fotografias, utilizando OCR para extrair o conteúdo.
- **Análise com IA:** compara as informações do currículo com os requisitos da vaga.
- **Pontuação de compatibilidade:** apresenta um indicador de correspondência entre currículo e oportunidade.
- **Palavras-chave:** identifica termos encontrados e requisitos que podem estar ausentes.
- **Pontos fortes:** destaca competências e experiências relevantes para a oportunidade.
- **Sugestões de melhoria:** apresenta recomendações para melhorar a apresentação do currículo.
- **Otimização para ATS:** gera uma versão reorganizada e otimizada do currículo.
- **Edição e comparação:** permite revisar, editar e comparar o currículo original com a versão otimizada.
- **Exportação em PDF:** possibilita exportar o currículo otimizado em um formato com texto selecionável.

## Demonstração da aplicação

### 1. Tela inicial

Apresentação da plataforma Meu CV AI.

![Tela inicial](documentos/imagens/Tela%20inicial.PNG)

### 2. Entrada de currículo e vaga

Área para inserir o currículo e a descrição da oportunidade.

![Inserção de currículo e vaga](documentos/imagens/inser%C3%A7%C3%A3o%20do%20CV%20e%20vaga.PNG)

### 3. Resultado da análise

Visualização da compatibilidade entre o currículo e a vaga.

![Resultado da análise](documentos/imagens/resultado%201.PNG)

![Detalhes da análise](documentos/imagens/Resultado2.PNG)

![Mais detalhes da análise](documentos/imagens/resultado3.PNG)

### 4. Currículo otimizado

Visualização da versão otimizada do currículo para sistemas ATS.

![Currículo otimizado](documentos/imagens/otimizado.PNG)

### 5. Outra visualização da plataforma

![Tela inicial alternativa](documentos/imagens/Tela%20inicial%202.PNG)

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React | Construção da interface |
| TypeScript | Tipagem e organização do código |
| TanStack Start | Estrutura da aplicação |
| Tailwind CSS | Estilização e responsividade |
| Lovable AI Gateway | Integração com Inteligência Artificial |
| Firecrawl | Extração de conteúdo de links públicos |
| Tesseract.js | Reconhecimento de texto em imagens (OCR) |
| PDF.js | Extração de texto de arquivos PDF |
| Mammoth | Leitura de documentos DOCX |
| jsPDF | Geração de arquivos PDF |
| Vitest | Testes automatizados |

## Como funciona a análise

O funcionamento da aplicação foi organizado em algumas etapas:

1. O usuário insere seu currículo por texto ou arquivo.
2. O usuário informa a descrição da vaga por texto, link ou imagem.
3. A aplicação extrai o conteúdo dos documentos e das imagens.
4. O usuário pode revisar e editar os textos extraídos.
5. A Inteligência Artificial analisa o currículo em relação aos requisitos da oportunidade.
6. O sistema apresenta a compatibilidade, palavras-chave, pontos fortes e sugestões.
7. O usuário pode gerar uma versão otimizada do currículo.
8. A versão final pode ser revisada, editada e exportada em PDF.

## Cuidados com a fidelidade das informações

Um dos principais cuidados durante o desenvolvimento foi evitar que a Inteligência Artificial inventasse experiências, qualificações ou habilidades que o candidato não possui.

Por isso, a geração do currículo otimizado utiliza as informações fornecidas pelo próprio usuário e conta com uma verificação adicional de fidelidade.

A pontuação de compatibilidade é uma estimativa para auxiliar o candidato e não representa garantia de aprovação em processos seletivos.

## Privacidade e limitações

- Não existe cadastro, login, banco de dados ou histórico de currículos.
- Os arquivos são processados localmente no navegador para extração de conteúdo.
- Os textos permanecem na memória da aplicação até que a página seja fechada ou recarregada.
- Somente os textos necessários para análise e geração são enviados à IA.
- A integração com Firecrawl pode utilizar créditos do Lovable.
- Links de vagas podem não funcionar quando o site exige autenticação ou bloqueia automações.
- O OCR pode apresentar erros, por isso o texto extraído deve ser revisado antes da análise.
- PDFs digitalizados sem camada de texto não são extraídos como currículos; nesses casos, o usuário pode inserir o conteúdo manualmente.

## Desenvolvimento do projeto com Inteligência Artificial

O projeto foi desenvolvido utilizando o Lovable como ferramenta de criação assistida por Inteligência Artificial.

O processo começou com a definição do problema e a elaboração de um mega prompt em Markdown, descrevendo o objetivo, as funcionalidades, a experiência do usuário e as regras de funcionamento da aplicação.

Após a primeira geração, foram realizados refinamentos para melhorar a experiência de uso, principalmente em dispositivos móveis.

Entre as principais melhorias implementadas estão:

- Importação de currículos em PDF e DOCX.
- Entrada de vagas por links públicos.
- Importação de múltiplas capturas de tela e fotografias.
- Extração de texto por OCR.
- Revisão do conteúdo extraído antes da análise.
- Melhorias na geração e edição do currículo otimizado.
- Exportação de PDF com texto selecionável.
- Validações para preservar a fidelidade das informações do candidato.

## Mega prompt principal

O prompt abaixo representa a especificação principal utilizada para orientar a construção da aplicação.

```text
Crie uma aplicação web chamada Meu CV AI, uma ferramenta
inteligente para comparar currículos com descrições de
vagas de emprego utilizando Inteligência Artificial.

OBJETIVO:
Permitir que qualquer profissional analise seu currículo
em relação a uma vaga, identifique compatibilidades,
palavras-chave encontradas e ausentes, pontos fortes e
oportunidades de melhoria.

A aplicação deve gerar uma versão otimizada do currículo
para sistemas ATS, sem inventar experiências,
qualificações ou habilidades.

PÚBLICO:
Profissionais de qualquer área que desejam melhorar
seus currículos e aumentar a compatibilidade com vagas.

IDENTIDADE VISUAL:
- Interface moderna e profissional.
- Design responsivo, priorizando dispositivos móveis.
- Fundo azul-marinho escuro.
- Cards em tons escuros.
- Detalhes em roxo.
- Indicadores positivos em verde.
- Tipografia clara e boa legibilidade.
- Navegação simples e intuitiva.

ENTRADA DO CURRÍCULO:
- Permitir inserir texto manualmente.
- Permitir importar arquivos PDF.
- Permitir importar arquivos DOCX.
- Extrair o texto dos documentos no navegador.
- Permitir editar o conteúdo extraído.
- Permitir remover e substituir arquivos.

ENTRADA DA VAGA:
- Permitir colar a descrição da vaga.
- Permitir informar um link público.
- Permitir importar múltiplas imagens e capturas
  de tela.
- Permitir fotografar a descrição da vaga pelo celular.
- Utilizar OCR ou visão computacional para extrair
  o conteúdo das imagens.
- Permitir revisar e editar o texto extraído.
- Não iniciar a análise sem a confirmação do usuário.

ANÁLISE COM INTELIGÊNCIA ARTIFICIAL:
Comparar o currículo com a descrição da vaga.
Apresentar:
- Pontuação de compatibilidade de 0 a 100.
- Palavras-chave encontradas.
- Palavras-chave ausentes.
- Competências compatíveis.
- Pontos fortes do candidato.
- Requisitos que precisam de atenção.
- Sugestões de melhoria.

OTIMIZAÇÃO DO CURRÍCULO:
- Gerar uma versão otimizada para ATS.
- Utilizar linguagem profissional.
- Organizar as informações em uma coluna.
- Melhorar a apresentação das experiências e competências.
- Preservar todas as informações reais do candidato.
- Nunca inventar experiências, cursos ou qualificações.
- Permitir edição manual do resultado.
- Permitir comparação entre original e otimizado.
- Permitir copiar e exportar em PDF.

SEGURANÇA E PRIVACIDADE:
- Não criar cadastro ou login.
- Não criar banco de dados ou histórico.
- Não armazenar os arquivos do usuário.
- Manter credenciais e chamadas protegidas no servidor.
- Enviar à IA somente os textos necessários.
- Validar os resultados antes de exibi-los.

EXPERIÊNCIA DO USUÁRIO:
- Criar estados de carregamento.
- Exibir mensagens de erro claras.
- Validar os campos obrigatórios.
- Garantir boa experiência em celulares.
- Evitar funcionalidades falsas ou dados simulados.

Antes de implementar, analise os requisitos e organize
a estrutura da aplicação.

Construa uma aplicação funcional, moderna, responsiva
e pronta para publicação.
```

## Prompts de refinamento utilizados durante o desenvolvimento

### 1. Importação de currículos

```text
Adicione a funcionalidade de importar currículos
nos formatos PDF e DOCX.

Utilize bibliotecas adequadas para extrair o texto
dos documentos diretamente no navegador.

Após a extração, preencha o campo de currículo
automaticamente, permitindo que o usuário revise
e edite o conteúdo antes da análise.

Mantenha a funcionalidade de inserção manual
de texto e não altere o fluxo que já funciona.
```

### 2. Importação de vagas por imagens e links

```text
Melhore a entrada de descrições de vagas,
priorizando a experiência em dispositivos móveis.

Permita:
- Inserir texto manualmente.
- Informar links públicos de vagas.
- Enviar múltiplas capturas de tela.
- Enviar fotografias da descrição da vaga.
- Utilizar a câmera traseira quando disponível.

Utilize OCR e recursos de visão da IA para extrair
o conteúdo das imagens.

Apresente o texto extraído para revisão e edição
antes de iniciar a análise.

Para links que exigirem autenticação ou bloquearem
a extração, apresente uma mensagem clara e ofereça
a inserção manual ou por imagem como alternativa.
```

### 3. Refinamento final e testes

```text
Analise o projeto existente antes de realizar
qualquer alteração.

Não reconstrua a aplicação do zero e não remova
funcionalidades que já estejam funcionando.

Verifique:
- Importação de PDF e DOCX.
- Entrada de vagas por texto, links e imagens.
- Extração de texto por OCR.
- Análise real com Inteligência Artificial.
- Identificação de palavras-chave.
- Geração do currículo otimizado.
- Preservação das informações originais.
- Edição e comparação dos currículos.
- Exportação de PDF.
- Responsividade em celulares e computadores.

Corrija problemas encontrados, mantenha as
validações de segurança e evite dados simulados.

Ao finalizar, informe as alterações realizadas
e os testes executados.
```

## Testes e validações

Durante a finalização, foram realizados testes automatizados e verificações funcionais, incluindo:

- Formatos de arquivos permitidos e rejeitados.
- Leitura de PDFs com múltiplas páginas.
- Importação de documentos DOCX.
- Tratamento de arquivos inválidos.
- Importação de múltiplas imagens.
- Extração real de texto por OCR.
- Links públicos e links inacessíveis.
- Preservação dos textos inseridos.
- Análise e geração de currículos com IA.
- Edição e comparação das versões.
- Exportação de PDF com texto extraível.
- Verificação das telas em celulares e computadores.

Comando de testes utilizado:

```bash
bunx vitest run --maxWorkers=2
```

## Como executar o projeto localmente

É necessário ter Node.js e npm instalados.

```bash
git clone https://github.com/CharlesRochaGit/meucvai.git

cd meucvai

npm install

npm run dev
```

Observação: as integrações de IA e Firecrawl dependem da configuração e das credenciais disponíveis no ambiente Lovable.

## Aprendizados

O desenvolvimento deste projeto proporcionou contato prático com:

- Construção de aplicações web com React e TypeScript.
- Utilização de ferramentas de desenvolvimento assistido por IA.
- Engenharia de prompt e especificação de requisitos.
- Integração com serviços de Inteligência Artificial.
- Manipulação e extração de arquivos PDF e DOCX.
- Reconhecimento óptico de caracteres (OCR).
- Validação de informações geradas por IA.
- Testes automatizados.
- Desenvolvimento responsivo.
- Publicação e integração com GitHub.

Mais do que construir uma aplicação, este projeto foi uma oportunidade de transformar uma ideia em um produto funcional, passando por planejamento, desenvolvimento, testes, refinamentos e publicação.

## Desenvolvedor

**Charles Donato Rocha**

Estudante de Análise e Desenvolvimento de Sistemas, em transição de carreira para a área de tecnologia.

Tenho interesse em desenvolvimento web, tecnologia e soluções que utilizam Inteligência Artificial para resolver problemas reais.

- GitHub: https://github.com/CharlesRochaGit
- LinkedIn: https://www.linkedin.com/in/charles-donato-rocha

---

Desenvolvido como parte de um desafio prático da DIO, com apoio de ferramentas de Inteligência Artificial.

**Meu CV AI — Tecnologia para aproximar talentos de oportunidades.**
