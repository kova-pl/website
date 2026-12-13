// Pages serves only the rendered static assets, never the SSR build modules.
import {readdirSync,rmSync} from 'node:fs'
const output=new URL('../preview/',import.meta.url)
for(const entry of readdirSync(output)){
  if(entry==='chunks'||entry==='collections'||entry.endsWith('.mjs')){
    rmSync(new URL(entry,output),{recursive:true,force:true})
  }
}
