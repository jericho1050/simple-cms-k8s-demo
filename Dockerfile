# 1. Install dependencies
FROM node:20-alpine AS deps
WORKDIR /app

# Copy package.json and package-lock.json (or other lock file)
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# 2. Build the application
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Set environment variables for build
ENV NEXT_TELEMETRY_DISABLED 1

# Build the Next.js application
RUN npm run build

# 3. Production image
FROM node:20-alpine AS runner
WORKDIR /app

# Set environment variables for production
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# The data directory will be created inside the container at runtime if it doesn't exist
# You might want to mount a volume here in a real deployment
# e.g., using `docker run -v my-data:/app/data ...`
RUN mkdir -p data && chown -R nextjs:nodejs data

USER nextjs

EXPOSE 3000

ENV PORT 3000
# Use the correct host for containerized environments
ENV HOSTNAME 0.0.0.0

# Start the application
CMD ["node", "server.js"]
