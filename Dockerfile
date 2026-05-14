# --- MULTI-STAGE PRODUCTION DOCKER ENGINE ARCHITECTURE ---
# --- Phase 1: Installs Node.js & Dependencies ---
FROM node:18-alpine AS deps
# Install libc6-compat to prevent node_modules linking issues on Alpine
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Leverage cache to copy package.json & lockfiles
COPY package.json package-lock.json* ./
RUN npm ci

# --- Phase 2: Code Builders ---
FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable telemetry during build phase
ENV NEXT_TELEMETRY_DISABLED 1

# Generate Prisma Node modules and build application
RUN npx prisma generate
RUN npm run build

# --- Phase 3: Compact Production Runners ---
FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Add dedicated low-privilege container users for HIPAA compliance
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy build artifacts
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

# Expose application port
EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Fire standalone Next.js production server
CMD ["node", "server.js"]
