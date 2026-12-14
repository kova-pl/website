import fs from 'node:fs'
import {defineConfig} from 'astro/config'
import starlight from '@astrojs/starlight'
export default defineConfig({
  site:'https://kova-lang.org', base:'/preview/', build:{assets:'assets'},outDir:'../preview',
  integrations:[starlight({title:'Kova',pagefind:false,defaultLocale:'root',
    locales:{root:{lang:'en',label:'English'},'zh-cn':{lang:'zh-CN',label:'中文'}},
    expressiveCode:{themes:['github-dark','github-light'],defaultProps:{wrap:true,preserveIndent:true},shiki:{langs:[{...JSON.parse(fs.readFileSync('src/generated/grammar.json','utf8')),name:'kova',aliases:['keel']}]},styleOverrides:{borderRadius:'5px',codeFontFamily:'Jet,monospace',codeFontSize:'13.25px',codeLineHeight:'1.58',codePaddingInline:'0.95rem',frames:{frameBoxShadowCssValue:'none'}}},
    components:{Header:'./src/Header.astro',PageTitle:'./src/PageTitle.astro'},
    head:[
      {tag:'meta',attrs:{name:'robots',content:'noindex'}},
      {tag:'meta',attrs:{property:'og:site_name',content:'Kova'}},
      {tag:'meta',attrs:{property:'og:image',content:'https://kova-lang.org/og.png'}},
      {tag:'meta',attrs:{property:'og:image:width',content:'1200'}},
      {tag:'meta',attrs:{property:'og:image:height',content:'630'}},
      {tag:'meta',attrs:{name:'twitter:card',content:'summary_large_image'}},
      {tag:'meta',attrs:{name:'twitter:image',content:'https://kova-lang.org/og.png'}}
    ]
  })]
})
