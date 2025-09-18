# Desafio de Automação de Testes - Saucedemo

Este projeto é uma prova de conceito (PoC) de automação de testes web para o site de e-commerce fictício [https://www.saucedemo.com/](https://www.saucedemo.com/).

A automação foi desenvolvida para validar o fluxo de cadastro e pesquisa de produtos, cobrindo as seguintes etapas:
- Login com credenciais padrão.
- Navegação e pesquisa de produtos.
- Validação de detalhes do produto.
- Adição ao carrinho e checkout.
- Finalização de pedido.

## Requisitos Técnicos
- **Ferramenta de Automação:** Playwright
- **Linguagem:** JavaScript
- **Arquitetura:** Page Object Model (POM)

## Estrutura do Projeto
- `tests/`: Contém os arquivos de teste de ponta a ponta (`e2e.spec.js`).
- `pages/`: Implementação do Page Object Model, com classes que representam cada página do site (e.g., `LoginPage.js`, `ProductsPage.js`).
- `playwright.config.js`: Arquivo de configuração do Playwright.

## Como Configurar e Executar

### Pré-requisitos
Certifique-se de ter o Node.js instalado em sua máquina.

### Instalação
1. Clone este repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>

2. Navegue até a pasta do projeto:
    ```bash
   cd <NOME_DA_PASTA>

3. Instale as dependências do projeto:
    ```bash
   npm install

4. Instale os navegadores e suas dependências de sistema (se estiver no Linux):
    ```bash
    npx playwright install --with-deps

Nota: Se a instalação falhar devido a permissões, use sudo e o caminho completo do npx. Por exemplo: sudo /usr/local/bin/npx playwright install --with-deps.

### Execução dos Testes
Para rodar todos os testes nos navegadores configurados (Chromium, Firefox e WebKit), execute o seguinte comando:
    ```bash
   npx playwright test

### Visualizando o Relatório de Testes
Para gerar um relatório HTML interativo com os resultados dos testes, execute:
    ```bash
    npx playwright show-report


## Integração Contínua (CI) com GitHub Actions

Este projeto utiliza o GitHub Actions para automatizar a execução dos testes de forma contínua. 

### Como a Pipeline Funciona

O workflow de CI é configurado para ser ativado automaticamente nas seguintes situações:

1. Push para a branch main: Sempre que um novo código é enviado para a branch principal. 

2. Pull Request para a branch main: Quando uma solicitação para mesclar código é criada.

3. Ao ser acionado, o workflow realiza os seguintes passos:

    Checkout do Código: Clona o projeto do repositório.

### Configuração do Ambiente: 

1. Instala o Node.js e todas as dependências do projeto.

2. Instalação dos Navegadores: Instala os navegadores e suas dependências de sistema no servidor virtual.

3. Execução dos Testes: Roda todos os testes do Playwright. Os testes devem ser executados corretamente e validar os critérios exigidos.

4. Geração do Relatório: Gera um relatório HTML dos resultados do teste e o armazena como um artefato.

### Como Visualizar os Resultados da Pipeline
Para acompanhar o status e o resultado das execuções, siga estes passos:

1. Acesse seu repositório no GitHub.

2. Clique na aba "Actions" no menu superior.

3. Selecione a execução mais recente na lista. Lá, você pode ver os logs detalhados de cada passo e, ao final, baixar o relatório playwright-report para uma análise completa dos testes. O relatório é uma parte essencial da documentação do projeto.
