from node:18

WORKDIR /backend

COPY package.json ./

RUN npm install
COPY . .
EXPOSE 6500
CMD [ "npm","start" ]