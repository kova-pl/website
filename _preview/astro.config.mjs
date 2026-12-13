import {defineConfig} from 'astro/config'
import starlight from '@astrojs/starlight'
export default defineConfig({
  site:'https://kova-lang.org', base:'/preview/', build:{assets:'assets'},outDir:'../preview',
  integrations:[starlight({title:'Kova',pagefind:false,defaultLocale:'root',
    locales:{root:{lang:'en',label:'English'},'zh-cn':{lang:'zh-CN',label:'中文'}},
    components:{Header:'./src/Header.astro'},
    head:[{tag:'meta',attrs:{name:'robots',content:'noindex'}}]
  })]
})
