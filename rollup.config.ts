import baseConfig from '@cleansimple/rollup-config/userscript';
import { defineConfig } from 'rollup';

export default defineConfig({
    ...baseConfig,
    input: 'src/main.tsx',
    output: [
        {
            name: 'GoogleImagesAllSizes',
            format: 'iife',
            file: './dist/google-images-all-sizes.js',
        },
    ],
});
