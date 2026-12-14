import type { MarkdownInstance } from 'astro'

const bookPartDefs=[
 ['part-1','第 1 篇 · 起步与基础','Part 1 · Foundations',1,3],
 ['part-2','第 2 篇 · 所有权与数据建模','Part 2 · Ownership & Data Modeling',4,6],
 ['part-3','第 3 篇 · 资源、内存与工程结构','Part 3 · Resources, Memory & Projects',7,11],
 ['part-4','第 4 篇 · 抽象、效应与并发','Part 4 · Abstraction, Effects & Concurrency',12,15],
 ['part-5','第 5 篇 · 元编程与底层系统','Part 5 · Metaprogramming & Low-Level Systems',16,18]
] as const

function resolvePartKey(group:string,code:string){
 if(group==='book'){
  const num=Number(code)
  const hit=bookPartDefs.find(([,,,start,end])=>num>=start&&num<=end)
  return hit?hit[0]:'part-1'
 }
 return group
}

export type StdTier='tier1'|'experimental'|'restricted'

const stdMeta:Record<string,{cat:string;tier:StdTier;symbols:string[]}>={
 overview:{cat:'overview',tier:'tier1',symbols:['std.*','x.*','kova query']},
 alloc:{cat:'core',tier:'experimental',symbols:['Allocator','Layout','FixedBufferAllocator']},
 mem:{cat:'core',tier:'tier1',symbols:['ArenaMgr','PoolMgr','MutIsland','Block']},
 bytes:{cat:'core',tier:'tier1',symbols:['Bytes','ByteSize','BitpackReader']},
 collections:{cat:'core',tier:'tier1',symbols:['Vec','HashMap','SlotMap','BTreeMap']},
 iter:{cat:'core',tier:'tier1',symbols:['Iterator','IntIter','kmerge_sorted']},
 err:{cat:'core',tier:'tier1',symbols:['AnyError','ErrorDisplay','isolate']},
 fmt:{cat:'core',tier:'tier1',symbols:['Buf','BoundedWriter','FormatWriter']},
 math:{cat:'core',tier:'tier1',symbols:['FloatMath','BitOps','BigUint']},
 'meta-contracts':{cat:'core',tier:'experimental',symbols:['WireShape','@requires','@ensures']},
 text:{cat:'text',tier:'tier1',symbols:['ByteScanner','CompiledLexer','Split']},
 unicode:{cat:'text',tier:'experimental',symbols:['properties','NFC','NFD']},
 json:{cat:'text',tier:'tier1',symbols:['JsonEncode','JsonDecode','JsonCursor']},
 encoding:{cat:'text',tier:'tier1',symbols:['ByteString','Base64','Varint']},
 compress:{cat:'text',tier:'experimental',symbols:['Deflate','Brotli','DecompressLimits']},
 crypto:{cat:'text',tier:'experimental',symbols:['CSPRNG','SHA-256','BLAKE3']},
 hash:{cat:'text',tier:'tier1',symbols:['CRC32','CRC32C','XXH3']},
 regex:{cat:'text',tier:'tier1',symbols:['Regex','NFA','Match']},
 io:{cat:'sys',tier:'tier1',symbols:['Reader','Writer','read_exact']},
 fs:{cat:'sys',tier:'tier1',symbols:['OsFs','File','OpenOptions']},
 path:{cat:'sys',tier:'tier1',symbols:['PathView','PathBuf','PathStyle']},
 os:{cat:'sys',tier:'tier1',symbols:['args','EnvPairs','pid']},
 process:{cat:'sys',tier:'tier1',symbols:['Cmd','CmdOutput']},
 signal:{cat:'sys',tier:'experimental',symbols:['Signal','SignalErr']},
 cli:{cat:'sys',tier:'experimental',symbols:['Command','Opt','Arg','Matches']},
 sys:{cat:'sys',tier:'restricted',symbols:['PageLease','foreign_lease','mmap']},
 task:{cat:'net',tier:'tier1',symbols:['TaskMgr','TaskScope','LimitMgr']},
 sync:{cat:'net',tier:'tier1',symbols:['Channel','Mutex','Oneshot']},
 time:{cat:'net',tier:'tier1',symbols:['Duration','Instant','Deadline']},
 net:{cat:'net',tier:'tier1',symbols:['TcpListener','TcpStream','UdpSocket']},
 tls:{cat:'net',tier:'experimental',symbols:['TlsClientConfig','TlsServerConfig']},
 http:{cat:'net',tier:'experimental',symbols:['HttpServer','HttpClient','SSE']},
 url:{cat:'net',tier:'tier1',symbols:['Url','QueryParams','join']},
 'rand-uuid':{cat:'ext',tier:'tier1',symbols:['Csprng','Rng','Uuid']},
 obs:{cat:'ext',tier:'experimental',symbols:['Logger','Span','TraceParent']},
 testing:{cat:'ext',tier:'experimental',symbols:['@test','TestContext','sim']},
 'recipes-and-x':{cat:'ext',tier:'restricted',symbols:['std.recipes','x.csv','x.toml']}
}

export const stdCategories=[
 {id:'core',label:'内存、容器与基础',en:'Core & Memory'},
 {id:'text',label:'文本、编码与安全',en:'Text, Data & Security'},
 {id:'sys',label:'系统、文件与进程',en:'System & I/O'},
 {id:'net',label:'并发、时间与网络',en:'Concurrency & Net'},
 {id:'ext',label:'测试、观测与扩展',en:'Testing & Extensions'}
] as const

const sources=import.meta.glob<MarkdownInstance<Record<string,any>>>('./generated/*/*.md',{eager:true})

export const chapters=Object.entries(sources).sort(([a],[b])=>a.localeCompare(b)).map(([file,source])=>{
 const [, ,group,name]=file.split('/')
 const std=group==='stdlib'
 const slug=name.replace(/\.md$/,'')
 const shortSlug=slug.replace(/^\d+-/,'')
 const path=std?'std/'+shortSlug:'docs/'+group+'/'+slug
 const title=String(source.frontmatter.title)
 const description=String(source.frontmatter.description||'')
 const label=std?(title.match(/^std\.\w+/)?.[0]||'标准库总览'):(source.frontmatter.sidebar?.label||title)
 const codeMatch=slug.match(/^(\d+)-/)
 const code=codeMatch?codeMatch[1].toUpperCase():''
 const partKey=resolvePartKey(group,code)
 const meta=std?stdMeta[shortSlug]:undefined
 const summary=std?title.slice(label.startsWith('std.')?label.length:0).replace(/^[ ·—：]+/,''):''
 return {path,title,description,group,partKey,label,std,slug:shortSlug,code,tier:meta?.tier||'tier1',cat:meta?.cat||'ext',symbols:meta?.symbols||[],summary,source}
})

export const bookParts=bookPartDefs.map(([key,label,en],i)=>({
 key,
 anchor:'part-'+key,
 code:`0${i+1}`,
 label,
 en,
 items:chapters.filter(c=>c.group==='book'&&c.partKey===key)
}))

export const referenceDocs=chapters.filter(c=>c.group==='reference')
export const guideDocs=chapters.filter(c=>c.group==='guides')

export const sections=[
 ...bookParts,
 {key:'reference',anchor:'reference',code:'06',label:'语言参考与速查',en:'Language Reference',items:referenceDocs},
 {key:'guides',anchor:'guides',code:'07',label:'工程与迁移指南',en:'Engineering & Migration Guides',items:guideDocs},
 {key:'stdlib',anchor:'std',code:'08',label:'标准库',en:'Standard Library',items:chapters.filter(c=>c.std)}
]

export const library=chapters.filter(c=>c.std)
export const stdOverview=library.find(c=>c.slug==='overview')
export const libraryGroups=stdCategories.map(c=>({...c,items:library.filter(m=>m.cat===c.id)}))
export const book=sections.filter(s=>s.key!=='stdlib')
