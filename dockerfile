# 1. Utilizamos una imagen de Node.js
FROM node:22 

# 2. Creamos el directorio de trabajo
WORKDIR /app

# 3. Copiamos los archivos de dependencias
COPY package*.json ./

# 4. Instalamos las dependencias
RUN npm install

# 5. Copiamos el resto del proyecto
COPY . .

# 6. Indicamos el puerto de la aplicación
EXPOSE 3000

# 7. Ejecutamos la aplicación
CMD ["node", "app.js"]
