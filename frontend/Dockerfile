FROM node:24-slim
WORKDIR /app
RUN npm install -g pnpm@12.3.4
COPY package.json pnpm-*.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG NEXT_PUBLIC_PREDICT_URL
ENV NEXT_PUBLIC_PREDICT_URL=$NEXT_PUBLIC_PREDICT_URL
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
