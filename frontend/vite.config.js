import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({

    base: '/',

    server: {
        port: 5173,
        open: false
    },

    build: {
        outDir: 'dist',

        rolldownOptions: {
            input: {
                home: resolve(root, 'index.html'),
                about: resolve(root, 'pages/about/index.html'),
                contact: resolve(root, 'pages/contact/index.html'),
                login: resolve(root, 'pages/login/index.html'),
                signup: resolve(root, 'pages/signup/index.html')
            }
        }
    }

});