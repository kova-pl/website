export function data(zh:boolean){
const tr=(a:string,b:string)=>zh?b:a
const url=(path='',cn=zh)=>'/preview/'+(cn?'zh-cn/':'')+(path?path+'/':'')
const git='https://github.com/kova-pl/kova'
const docs='https://docs.kova-lang.org/zh-cn/'
const nav=[['docs',tr('Docs','文档')],['std',tr('Standard Library','标准库')],['blog',tr('Blog','博客')]]

const posts=[
 {
  slug:'contracts',
  index:'01',
  kind:tr('Design','设计'),
  meta:tr('2026 · 3 min read','2026 · 约 3 分钟'),
  title:tr('What should a function tell its caller?','一个函数应该告诉调用者什么？'),
  summary:tr('How a small change to a function signature can save a coding agent a trip through the implementation.','一次小小的签名调整，如何让调用者和 AI Agent 少读一遍函数实现。'),
  lead:tr('Consider a parser that returns zero on failure. A caller reading the signature cannot distinguish a valid zero from an error. It has to read the parser, then inspect every place where the result is used.','假设一个解析函数在失败时约定返回 `0` 或 `-1`。只看函数签名时，调用者无法区分「合法结果就是 0」和「解析失败」——它被迫点进函数实现逐行排查，再检查所有调用点怎么处理这个返回值。'),
  beforeLabel:tr('Ambiguous sentinel return','隐含哨兵值（必须读实现才知道 0 的含义）'),
  beforeCode:'fn parse_port(raw: String) -> i64 {\n    // returns 0 on empty input or overflow?\n    ...\n}',
  heading:tr('Make failure visible','把失败写进类型，而不是写进注释'),
  body:tr('Giving failure its own type moves that decision into the interface. A reviewer or agent can now ask a narrower question directly at the call site: what happens when parsing fails?','把失败情况放进 `Option` 或 `Result` 之后，边界语义直接成为接口的一部分。审阅者或 Agent 不需要跳进实现体，就能在调用点看到明确的分支：`?` 向上传播、`??` 给出默认值，或通过 `match` 处理错误枚举。'),
  afterLabel:tr('Explicit contract in signature','显式签名契约（调用点即可验证）'),
  afterCode:'fn parse_port(raw: String) -> Result[u16, PortErr] {\n    let port = std.text.parse_u64(raw) ?? return Err(PortErr.Invalid)\n    if port == 0 || port > 65535 { return Err(PortErr.OutOfRange) }\n    return Ok(builtin.truncate[u16](port))\n}'
 },
 {
  slug:'builds',
  index:'02',
  kind:tr('Engineering','工程'),
  meta:tr('2026 · 4 min read','2026 · 约 4 分钟'),
  title:tr('The cost of a second build','第二次构建的成本'),
  summary:tr('A way to measure the edit, check and retry loop across parallel worktrees.','当多个 Git Worktree 同时运行，如何衡量「修改—检查—重试」闭环的真实成本。'),
  lead:tr('A clean build measures the wait before the first run. During a repair loop, the next ten incremental checks account for most of the time a developer or agent spends waiting.','全量冷编译衡量的只是第一次运行前的等待；而在真实修 Bug 的过程里，真正拖慢吞吐的是接下来连续十几次「改两行 → 检查 → 看报错」的增量闭环耗时与磁盘写入量。'),
  beforeLabel:tr('Measure the edit-check-retry loop','测量增量检查与并行工作树开销'),
  beforeCode:'kova check --format=agent\nkova build --timings --json\nkova build --timings-chrome trace.json',
  heading:tr('Change one thing','一次只改一个地方，对比两次轨迹'),
  body:tr('Start by editing a private function body. Then change a public signature. Record the modules rechecked, bytes written, and time to the first diagnostic—and repeat across two Git worktrees sharing the same cache.','先只改一个私有函数的实现体，再改一次公开结构体或函数签名。分别记录受重编的单元数、写盘字节数与首条诊断延迟；接着在两个共享构建缓存的 Git Worktree 上重复测量，你会直观看到模块边界摘要防火墙省下了多少重复劳动。'),
  afterLabel:tr('Summary firewall behavior','模块边界摘要命中效果'),
  afterCode:'// 1. Private body edit -> downstream callers hit cache\n// 2. Public signature edit -> only direct dependents recheck\n// 3. Parallel worktrees -> shared global CAS object reuse'
 }
]

const tour=tr('Quickstart','快速上手')
const index=[['','Kova'],...nav,['docs/tour',tour+' · Hello, Kova'],['std/text','std.text'],['std/text/starts-with','std.text.starts_with'],...posts.map(p=>['blog/'+p.slug,p.title])]
return {tr,url,git,docs,nav,tour,index,posts,search:tr('Search','搜索')}
}
