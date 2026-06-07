# AURA - Atelier de Beleza & Nail/Lash Design (Premium Website)

Este é um site institucional de altíssima fidelidade e padrão visual, projetado para profissionais esteticistas focadas em **alongamento de unhas em gel**, **extensões de cílios** e **design de sobrancelhas**.

O site foi inteiramente desenvolvido com base em princípios e técnicas avançadas de UI/UX, extraídas de referências digitais renomadas globalmente.

---

## 🔮 Princípios de Design Aplicados (Design Spells, Godly, Mobbin, Designvault)

1. **Estética Editorial Imersiva (Inspirado no Godly.website)**:
   - **Tipografia Nobre**: Contraste refinado entre **Playfair Display** (títulos serifados com estilo revista de moda) e **Plus Jakarta Sans** (corpo de texto geométrico, limpo e super legível).
   - **Esquema de Cores**: Modo escuro luxuoso. Fundo em Obsidiana Profundo (`#08060D`), superfícies de cards em Ametista Muted (`#110B1C`) e acentos dourados brilhantes Champanhe (`#E6C59E`) e Rose (`#E8A598`).
   - **Iluminação Nebula**: Efeitos de luz sutilmente animados no fundo (glowing gradients) simulando névoas luminosas para direcionar o olhar.

2. **Detalhamento e Microinterações (Inspirado no Designspells.com)**:
   - **Slider Antes & Depois**: Um comparador deslizável e tátil de alta precisão que permite ver a transformação física dos cílios naturais para a extensão russa.
   - **Spotlight Hover nos Cards**: O cursor do mouse aciona uma iluminação radial de rastreamento no Bento Grid, mudando a percepção tridimensional das bordas de gel fosco.
   - **Confete Físico Nativo**: Animação de comemoração após o agendamento simulando gravidade, rotação e resistência do vento, feita diretamente no Canvas HTML5, sem bibliotecas externas pesadas.

3. **Usabilidade Sem Atrito (Inspirado no Mobbin.com)**:
   - **Agendamento Inteligente em Etapas (Wizard)**: Fluxo progressivo que divide a seleção de serviços, escolha de calendário e envio de dados para evitar sobrecarga mental.
   - **Integração com WhatsApp**: O fechamento do agendamento gera automaticamente uma mensagem estruturada contendo serviço, duração total, valor previsto e data/hora, enviada diretamente ao WhatsApp comercial do estúdio.
   - **Conectividade Direta**: Clicar nos cards de serviços do Bento Grid seleciona automaticamente o item correspondente e direciona o usuário direto para a segunda etapa do agendamento.

4. **Sistemas e Componentização (Inspirado no Designvault.io)**:
   - **Bento Grid**: Organização lógica de alta densidade no layout de serviços, separando em caixas as informações críticas de unhas, cílios, biossegurança e facilidades.
   - **Bordas Douradas de Vidro**: Bordas e divisores translúcidos com efeito de vidro fosco (`backdrop-filter`) que criam camadas de profundidade elegantes.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**: Estruturação limpa com foco em SEO (Meta tags de compartilhamento e indexação).
- **CSS3 Moderno**: Variáveis nativas, flexbox, grid layouts, animações em keyframes e transições fluidas com curvas de Bézier personalizadas (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **JavaScript ES6+**: Manipulação limpa da DOM, Canvas API nativa para partículas de confete e Intersection Observer API para navegação inteligente.
- **Ativos de Imagem**: Imagens de altíssima definição (8K de fidelidade) geradas por IA para representar cílios, unhas de gel e lamination perfeitamente.

---

## 🚀 Como Executar o Projeto Localmente

Como a aplicação foi desenvolvida em tecnologias nativas da Web para velocidade máxima, ela pode ser executada sem a necessidade de etapas complexas de compilação:

### Método 1: Abertura Direta
Basta dar dois cliques no arquivo [index.html](file:///h:/ProjetosAntigravity/aura-atelier/index.html) para abri-lo diretamente em qualquer navegador moderno (Chrome, Safari, Firefox ou Edge).

### Método 2: Servidor Local (Recomendado para melhor simulação de APIs)
Se você tiver o Python ou Node.js instalados, pode iniciar um servidor web local rápido no terminal:

**Com Python:**
1. Abra o terminal na pasta do projeto.
2. Execute o comando: `python -m http.server 8000`
3. Acesse `http://localhost:8000` no seu navegador.

**Com Node/NPM:**
1. Abra o terminal na pasta do projeto.
2. Execute o comando: `npx http-server` ou `npx live-server`
3. Abra o endereço gerado pelo terminal.
