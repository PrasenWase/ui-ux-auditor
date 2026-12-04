FROM mcr.microsoft.com/playwright:v1.61.1-noble

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev --ignore-scripts

COPY . .

ENV NODE_ENV=production

EXPOSE 10000

CMD ["npm", "start"]
