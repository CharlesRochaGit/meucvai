# CV Match AI — Plano de implementação

## Visão geral
Aplicação web em português onde qualquer pessoa cola a descrição de uma vaga e seu currículo, recebe uma análise de compatibilidade e baixa uma versão otimizada para ATS em PDF — sem nenhuma informação inventada.

## Telas
1. **Página inicial** — apresentação do produto, como funciona em 3 passos, botão "Analisar meu currículo".
2. **Análise (entrada)** — dois campos lado a lado (no celular, empilhados): descrição da vaga e currículo. Opção de colar texto ou enviar arquivo PDF/DOCX do currículo. Botão "Analisar".
3. **Resultado** — 
   - Percentual de correspondência em destaque (indicador circular com cor por faixa).
   - Resumo da compatibilidade.
   - Palavras-chave encontradas (etiquetas roxas) e ausentes (etiquetas neutras), agrupadas por tipo: habilidades técnicas, comportamentais, ferramentas, formação.
   - Sugestões de melhoria, cada uma marcada como "reescrita" (usa algo já presente) ou "lacuna" (algo que só o usuário pode adicionar se for verdade).
   - Botão "Gerar currículo otimizado".
4. **Currículo otimizado** — pré-visualização em formato ATS (uma coluna, títulos padrão, sem tabelas), edição manual do texto, comparação com o original, botão "Baixar PDF".

## Funcionalidades
- Análise da vaga × currículo por IA com resposta estruturada (percentual, palavras-chave, sugestões).
- Geração do currículo otimizado reaproveitando apenas o conteúdo original: reorganiza, reescreve com os termos da vaga quando já há equivalente, e nunca acrescenta experiências, habilidades, cursos ou qualificações.
- Verificação de segurança: após gerar, conferir que cada termo novo aparece no original; avisar se algo suspeito surgir.
- Leitura de currículo enviado em PDF/DOCX.
- Exportação em PDF com texto selecionável (legível por ATS).
- Indicadores de carregamento, mensagens de erro claras e preservação do texto digitado.

## Identidade visual
Azul-marinho como base (cabeçalho, textos, fundos escuros), roxo como cor de destaque (botões, percentual, palavras encontradas), branco nos cartões e áreas de leitura. Tipografia moderna sem serifa, cantos arredondados, layout pensado primeiro para celular.

## Detalhes técnicos
- React + TypeScript + TanStack Start, Tailwind CSS v4 e shadcn/ui (Card, Textarea, Badge, Progress, Tabs, Button, Toast).
- IA via Lovable AI Gateway (`@lovable.dev/ai-gateway`), modelo padrão de texto, chamada apenas no servidor (server functions), com saída em JSON schema estrito para a análise e streaming para o currículo gerado.
- Prompt do sistema com a regra obrigatória de não invenção + checagem pós-geração no servidor.
- Extração de texto: `pdfjs-dist` (PDF) e `mammoth` (DOCX) no navegador.
- PDF: `@react-pdf/renderer` ou `jspdf` com texto real, uma coluna.
- Estado da análise mantido na sessão do navegador; sem conta de usuário nesta primeira versão.
- Testes unitários para o cálculo/validação de "nenhum termo inventado".

## Ordem de construção
1. Identidade visual e página inicial.
2. Tela de entrada com upload de arquivo.
3. Análise por IA e tela de resultado.
4. Geração do currículo otimizado com verificação.
5. Edição e exportação em PDF.

## Ideias opcionais (fora desta versão)
- Login e histórico de análises (exigiria Lovable Cloud).
- Vários modelos visuais de PDF.
- Carta de apresentação baseada no currículo.
