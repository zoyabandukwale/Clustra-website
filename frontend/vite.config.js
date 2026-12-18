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

                industries: resolve(root, 'pages/industries/index.html'),

                login: resolve(root, 'pages/login/index.html'),

                signup: resolve(root, 'pages/signup/index.html'),

                privacy: resolve(root, 'pages/privacy-policy/index.html'),

                terms: resolve(root, 'pages/terms-and-conditions/index.html')

            }

        }

    }

});