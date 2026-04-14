### Desafio Multi-Container Docker 
Este projeto consiste em uma aplicação Node.js integrada a um banco de dados PostgreSQL, configurada para rodar em um ambiente totalmente containerizado, focando em segurança, persistência de dados e isolamento de rede.

### Tecnologias Utilizadas
- Node.js: Aplicação backend.

- PostgreSQL: Banco de dados relacional.

- Docker & Docker Compose: Orquestração de containers.

### Arquitetura do Projeto
O projeto utiliza uma estratégia de Multi-stage Build no Dockerfile para garantir que a imagem final seja leve e segura, utilizando a imagem base alpine.

### Como Executar
1. Preparação das Variáveis de Ambiente
Crie um arquivo chamado .env na raiz do projeto (use o .env.example como base) e preencha as credenciais:

Snippet de código
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=nome_do_banco

2. Build e Execução
No terminal, execute o comando abaixo para construir as imagens e subir os serviços em segundo plano:

```bash
    docker-compose up -d --build
```
A aplicação estará disponível em: http://localhost:3000.

### Testes de Validação
Para testar se o isolamento e a comunicação interna via rede customizada estão funcionando:

```bash
    docker exec -it node_app ping db
```
### Verificar Persistência de Dados (Volumes)
Acesse o banco, crie uma tabela e insira um dado.

Remova os containers: docker-compose down.

Suba-os novamente: docker-compose up -d.

Verifique se os dados inseridos anteriormente continuam lá.

### Segurança
- Usuário não-root: O banco de dados foi configurado para rodar com um usuário específico definido no .env, evitando o uso do superusuário postgres.

- Informações sensíveis não estão no código-fonte, sendo gerenciadas via variáveis de ambiente.

- Uso de variantes alpine para reduzir a superfície de ataque.