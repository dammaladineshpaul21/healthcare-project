FROM node:18-alpine

WORKDIR /app

# Install dependencies first (leverage layer caching)
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --production

# Copy service files
COPY . .

# Expose the port the app listens on (default 3000)
EXPOSE 3000

CMD ["node", "src/index.js"]
