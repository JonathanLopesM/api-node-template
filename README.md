# layout-api-node-express

Caso for fazer build do projeto para validar - necessário usar o terminall bash para iniciar o projeto buidado - entrypoint funciona em bash/linux/docker

# dados para o .env

.env = {
DB_URL='rota/chave para banco de dados'
}

# AQUI

npx prettier --write .

# docker compose

docker build -t atende-por-mim .

# semCache

docker build --no-cache -t atende-por-mim .

docker run --env-file .env -p 4003:4003 atende-por-mim

# features

Configurando para criar um banco mongodb replica set com semelhança ao Mongo Atlas
-Cadastro de usuários filhos

TZ=UTC
