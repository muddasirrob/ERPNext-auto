FROM node:22-alpine

WORKDIR /app


COPY package.json pnpm-workspace.yaml* ./
# Copy other possible config files if needed before install
COPY vite.config.ts postcss.config.mjs default_shadcn_theme.css ./

# Just copy everything for simple setup
COPY . .

# Install dependencies
RUN npm install

# Start the dev server
CMD ["npm", "run", "dev", "--", "--host"]
