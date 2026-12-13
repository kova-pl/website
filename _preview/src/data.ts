export function data(zh:boolean){
const tr=(a:string,b:string)=>zh?b:a
const url=(path='',cn=zh)=>'/preview/'+(cn?'zh-cn/':'')+(path?path+'/':'')
const git='https://github.com/kova-pl/kova'
const docs='https://docs.kova-lang.org/zh-cn/'
const nav=[['docs',tr('Docs','文档')],['std',tr('Standard Library','标准库')],['blog',tr('Blog','博客')]]
const posts=[
 ['contracts',tr('Design','设计'),tr('What should a function tell its caller?','一个函数应该告诉调用者什么？'),tr('How a small change to a function signature can save a coding agent a trip through the implementation.','一次小小的签名调整，如何让 Agent 少读一遍函数实现。'),tr('Consider a parser that returns zero on failure. A caller reading the signature cannot distinguish a valid zero from an error. It has to read the parser, then inspect every place where the result is used.','假设解析函数在失败时返回零。调用者只看签名，无法区分合法的零和解析失败。它得读一遍解析器，再逐个检查结果的使用位置。'),tr('Make failure visible','让失败可见'),tr('Giving failure its own type moves that decision into the interface. A reviewer can now ask a narrower question. What does this caller do when parsing fails?','给失败单独的类型，接口就能表达这一区别。评审者只需追问一个更具体的问题。解析失败的时候，这个调用者做了什么？')],
 ['builds',tr('Engineering','工程'),tr('The cost of a second build','第二次构建的成本'),tr('A way to measure the edit, check and retry loop across parallel worktrees.','当多个工作树同时运行，如何衡量修改、检查与重试的成本。'),tr('A clean build measures the wait before the first run. During a repair, the next ten builds may account for most of the time an agent spends waiting.','全量构建衡量了第一次运行前需要等待多久。修复问题时，后续十次编译可能占据 Agent 大部分等待时间。'),tr('Change one thing','一次只改一个地方'),tr('Start with a private function body. Then change a public signature. Record the files rebuilt, the bytes written and the time to the first diagnostic. Repeat with two worktrees sharing the same dependencies.','先改一个私有函数的函数体，再改一个公开签名。分别记录重编译文件、写入字节数和首条诊断耗时。接下来，用两个共享依赖的工作树重复测量。')]
]
const tour=tr('Quickstart','快速上手')
const index=[['','Kova'],...nav,['docs/tour',tour+' · Hello, Kova'],['std/text','std.text'],['std/text/starts-with','std.text.starts_with'],...posts.map(p=>['blog/'+p[0],p[2]])]
return {tr,url,git,docs,nav,tour,index,posts,search:tr('Search','搜索')}
}