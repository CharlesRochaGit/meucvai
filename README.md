# CV Match AI

Aplicação do desafio DIO para comparar currículo e vaga com IA real, apresentar compatibilidade, palavras-chave, pontos fortes e sugestões, e gerar currículo ATS sem inventar qualificações.

## Funcionalidades
- Currículo por texto, PDF (`pdfjs-dist`) ou DOCX (`mammoth`), com extração no navegador e edição antes da análise.
- Vaga por texto, link público (Firecrawl + IA), múltiplos prints ou foto (`tesseract.js`, OCR local).
- Análise baseada em requisitos relevantes, com resultado estruturado validado, sem promessa de aprovação.
- Reescrita em uma coluna, com auditoria factual independente antes de exibir a versão gerada.
- Visualização, edição, comparação, cópia e PDF com texto selecionável (`jsPDF`).
- Sem login, banco, histórico ou armazenamento dos arquivos. Os textos ficam em memória até fechar/recarregar a página; somente os textos necessários à análise e geração são enviados à IA.

## Configuração e limites
- IA: integração Lovable AI Gateway no servidor; nunca expor credenciais ao navegador.
- Links: conexão Firecrawl gerenciada no Lovable, já conectada; utiliza créditos Lovable e pode falhar em páginas que exigem login ou bloqueiam automação. Não há contorno desses bloqueios.
- OCR: processa imagens localmente e baixa os recursos de reconhecimento na primeira utilização; requer internet e pode demorar em celulares. Revisar o texto extraído é necessário.
- PDFs digitalizados sem camada de texto não são lidos como currículo; nesses casos, colar o texto manualmente.
- Foto: solicita câmera traseira quando o navegador/dispositivo suporta; caso contrário, oferece seleção de arquivo. Câmera física não foi verificada no navegador automatizado.
- Verificação de fidelidade por IA e alerta de termos são salvaguardas, não uma prova absoluta; revisar o currículo antes de enviá-lo.

## Verificação
`bunx vitest run --maxWorkers=2`

Testados: formatos permitidos e rejeitados, PDFs de múltiplas páginas, DOCX, arquivos inválidos, múltiplos prints e leitura OCR real, link de vaga pública e link inacessível, preservação dos textos, análise e geração reais, edição/comparação, PDF extraível e telas de celular/computador. Nenhum arquivo foi enviado ao servidor durante a extração local.

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
