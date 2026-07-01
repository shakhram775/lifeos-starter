FROM node:18-alpine
WORKDIR /usr/src/app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install --silent || npm install --legacy-peer-deps --silent

# Copy rest
COPY . .

# Generate Prisma client (if used)
RUN npx prisma generate || true

# Run in development mode by default
ENV NODE_ENV=development
EXPOSE 4000
CMD ["npm", "run", "start:dev"]
