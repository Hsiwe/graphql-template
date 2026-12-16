FROM node:alpine

RUN apk add --no-cache make

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --ignore-scripts

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["sh", "-c", "npm run migrate:prod && npm run start:prod"]