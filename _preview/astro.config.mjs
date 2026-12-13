import fs from 'node:fs'
import {defineConfig} from 'astro/config'
import starlight from '@astrojs/starlight'
export default defineConfig({
  site:'https://kova-lang.org', base:'/preview/', build:{assets:'assets'},outDir:'../preview',
  integrations:[starlight({title:'Kova',pagefind:false,defaultLocale:'root',
    locales:{root:{lang:'en',label:'English'},'zh-cn':{lang:'zh-CN',label:'中文'}},
    expressiveCode:{themes:['github-dark','github-light'],shiki:{langs:[{...JSON.parse(fs.readFileSync('src/generated/grammar.json','utf8')),name:'kova',aliases:['keel']}]},styleOverrides:{borderRadius:'9px',codeFontFamily:'Jet,monospace',codeFontSize:'14px',codeLineHeight:'1.65',frames:{frameBoxShadowCssValue:'none'}}},
    components:{Header:'./src/Header.astro'},
    head:[{tag:'meta',attrs:{name:'robots',content:'noindex'}}]
  })]
})
