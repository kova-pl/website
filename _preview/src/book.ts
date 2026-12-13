import type { MarkdownInstance } from 'astro'

const groups=[
 ['getting-started','起步'],['core','语言核心'],['memory','内存与错误'],
 ['concurrency','并发与系统'],['toolchain','工具链与 Agent'],['reference','附录'],['stdlib','标准库']
]
const sources=import.meta.glob<MarkdownInstance<Record<string,any>>>('./generated/*/*.md',{eager:true})
export const chapters=Object.entries(sources).sort(([a],[b])=>a.localeCompare(b)).map(([file,source])=>{
 const [, ,group,name]=file.split('/')
 const std=group==='stdlib'
 const slug=name.replace(/\.md$/,'')
 const path=std?'std/'+slug.replace(/^\d+-/,''):'docs/'+group+'/'+slug
 const title=String(source.frontmatter.title)
 const label=std?(title.match(/^std\.\w+/)?.[0]||'标准库总览'):(source.frontmatter.sidebar?.label||title)
 return {path,title,group,label,std,source}
})
export const sections=groups.map(([key,label])=>({label,items:chapters.filter(c=>c.group===key)}))
export const library=chapters.filter(c=>c.std)
export const book=sections.filter(s=>s.label!=='标准库')
