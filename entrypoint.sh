#!/bin/sh

echo "Iniciando servidor..."
node --trace-deprecation --max-old-space-size=6144 --env-file .env dist/src/server.js &

echo "Iniciando worker..."
node --trace-deprecation --env-file .env dist/src/worker.js process-queue &

# Espera o primeiro processo morrer e encerra o container
wait -n
exit $?
