# ── STAGE 1: Builder ──
FROM node:22-alpine AS builder
WORKDIR /app

# Copia arquivos essenciais para instalar deps e buildar TS
COPY package.json package-lock.json* tsconfig.json* ./

# Instala todas as deps (incluindo dev)
RUN npm install

# Copia código fonte
COPY src ./src

# Compila TypeScript
RUN npm run build

# ── STAGE 2: Runner ──
FROM node:22-alpine AS runner
WORKDIR /app

# Copia apenas package.json e instala somente deps de produção
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

# Copia o build compilado do builder
COPY --from=builder /app/dist ./dist
COPY .env .env
COPY entrypoint.sh .
RUN chmod +x entrypoint.sh

# Expõe porta que o app vai rodar
EXPOSE 4003

# Comando para iniciar o app (JS compilado)
ENTRYPOINT [ "./entrypoint.sh" ]
CMD ["api"]
