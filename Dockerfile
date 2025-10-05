# Imagen base
FROM node:18

# Carpeta de trabajo
WORKDIR /usr/src/app

# Copiar archivos de dependencias
COPY package*.json ./
RUN npm install

# Copiar todos los archivos del proyecto, incluyendo .env
COPY . .

# Exponer el puerto de la API
EXPOSE 3000

# Comando para ejecutar la aplicación
CMD ["node", "server.js"]
