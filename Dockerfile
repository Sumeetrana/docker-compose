FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ENV DATABASE_URL=postgresql://postgres:mysecretpassword@localhost:5444/postgres_user
RUN echo $DATABASE_URL

RUN DATABASE_URL=$DATABASE_URL npx prisma migrate dev
RUN npx prisma generate

RUN npm run build

CMD ["npm", "start"]