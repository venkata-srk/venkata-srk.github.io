import { defineConfig } from 'vite';
import { compileTailwind } from './scripts/compile-tailwind.mjs';

export default defineConfig({
  plugins: [
    {
      name: 'refresh-tailwind-utilities',
      configureServer(server) {
        server.watcher.on('change', (file) => {
          if (!/[\\/](index\.html|src[\\/]sections[\\/].+\.js|src[\\/]tailwind\.css)$/.test(file)) return;
          compileTailwind().catch(error => server.config.logger.error(error.message));
        });
      },
    },
  ],
});
