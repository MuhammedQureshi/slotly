import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('.', import.meta.url))
export default defineConfig({
  root,
  plugins:[{name:'isolated-actions',enforce:'pre',resolveId(source,importer) {
    if ((source === './actions' && importer?.includes('/app/(dashboard)/')) ||
      /\/app\/\(dashboard\)\/.+\/actions$/.test(source)) return `${root}actions.ts`
  }}],
  resolve:{alias:{
    'next/navigation':`${root}navigation.ts`,
    '@':fileURLToPath(new URL('../..',import.meta.url)),
  }},
  server:{host:'127.0.0.1',port:3002,strictPort:true},
})
