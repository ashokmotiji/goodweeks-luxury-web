# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Production image
FROM node:20-alpine
WORKDIR /usr/src/app

# Copy only the build artifacts and package files
COPY --from=builder /usr/src/app/package.json ./ 
COPY --from=builder /usr/src/app/package-lock.json ./ 
COPY --from=builder /usr/src/app/.next ./.next
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/.env ./

# Set environment
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "run", "start"]
