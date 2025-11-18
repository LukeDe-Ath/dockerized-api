FROM node:22

# Directory
WORKDIR /app

# Dependencies
COPY package*.json ./
RUN npm install

# Source code
COPY . .

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 CMD curl -f http://localhost:3000/health || exit 1

CMD ["node", "app.js"]