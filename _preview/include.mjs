import {execFileSync} from 'node:child_process'
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const revision=process.env.DOCS_REF || (process.env.DOCS_DIR ? 'HEAD' : 'd3139351da3d7e56f7e4680194732c4128f8fae3f011d608b36a704af38faf97')
const work=mkdtempSync(join(tmpdir(),'kova-book-'))
try {
  const repo=process.env.DOCS_DIR || work
  const git=(...args)=>execFileSync('git',['-C',repo,...args])
  if(!process.env.DOCS_DIR){
    git('init','-q')
    git('fetch','--depth=1','https://github.com/kova-pl/docs.git',revision)
  }
  const prefix='src/content/docs/zh-cn/'
  const files=git('ls-tree','-r','--name-only',revision,prefix).toString().trim().split('\n').filter(path=>path.endsWith('.md'))
  if(!files.length) throw Error('No chapters found')
  rmSync('src/generated',{recursive:true,force:true})
  for(const path of files){
    const target=path.replace(prefix,'src/generated/')
    mkdirSync(target.slice(0,target.lastIndexOf('/')),{recursive:true})
    writeFileSync(target,git('show',revision+':'+path))
  }
  writeFileSync('src/generated/grammar.json',git('show',revision+':grammar/kova.tmLanguage.json'))
  console.log('Included',files.length,'pages from kova-pl/docs',revision)
} finally {rmSync(work,{recursive:true,force:true})}
