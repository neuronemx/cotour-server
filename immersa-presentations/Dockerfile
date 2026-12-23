FROM node:22-trixie-slim

ENV NODE_ENV=production
ENV PORT=8080

RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    ca-certificates \
    libreoffice \
    poppler-utils \
    python3 \
    python3-lxml \
    python3-pil \
    fonts-dejavu \
    fonts-liberation \
  && libreoffice --version \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi

COPY . .

# Fail the build rather than publish a runtime with a broken PPTX converter.
RUN node scripts/smoke-pptx-conversion.js

EXPOSE 8080

CMD ["npm", "start"]
