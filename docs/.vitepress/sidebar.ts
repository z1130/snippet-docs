import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/**
 * 侧边栏自动生成：扫描目录下的 md，取第一个标题作为文案，按文件名排序。
 * - 文件名带 `01-` 数字前缀的目录（notes 各章节）天然按序排列，无需配置
 * - 需要自定义顺序的分组，在调用处传文件名清单即可（只维护顺序，不维护标题和链接）
 * - 新增 md 文件零配置自动出现在侧边栏末尾
 */

/** 第一个标题不适合作为侧边栏文案时的覆盖（key 为 docs 相对路径） */
const titleOverrides: Record<string, string> = {
  'snippets/js/query-string.md': 'GetQueryString 传值',
  'notes/frontend/nuxt.md': 'Nuxt',
  // 各主题第一个文件顶部带主题 h1（如 # Vue3），需覆盖为章节名
  'notes/frontend/vue/01-setup.md': 'setup配置',
  'notes/server/nodejs/01-buffer.md': 'Buffer',
  'notes/java/javase/01-basics.md': '一、Java 基础',
}

/** 读取 md 第一个 ATX 标题（跳过 frontmatter 与代码块），取不到则回退为文件名 */
function readTitle(rel: string): string {
  const lines = fs.readFileSync(path.join(docsRoot, rel), 'utf8').split('\n')
  let inCode = false
  let inFrontmatter = false
  let isFirstLine = true
  for (const line of lines) {
    if (isFirstLine && line === '---') {
      inFrontmatter = true
      isFirstLine = false
      continue
    }
    isFirstLine = false
    if (inFrontmatter) {
      if (line === '---') inFrontmatter = false
      continue
    }
    if (/^\s*```/.test(line)) {
      inCode = !inCode
      continue
    }
    if (!inCode) {
      const m = /^#{1,6}\s+(.*)/.exec(line)
      if (m) return m[1].replace(/\*\*/g, '').trim()
    }
  }
  return path.basename(rel, '.md')
}

function item(rel: string): DefaultTheme.SidebarItem {
  return { text: titleOverrides[rel] ?? readTitle(rel), link: `/${rel.replace(/\.md$/, '')}` }
}

/** 扫描目录生成 items；order 中列出的文件名排在前面并按其顺序，其余按文件名排序排后 */
function dirItems(dir: string, order: string[] = []): DefaultTheme.SidebarItem[] {
  const files = fs.readdirSync(path.join(docsRoot, dir)).filter((f) => f.endsWith('.md'))
  const rank = (f: string) => {
    const i = order.indexOf(f)
    return i === -1 ? `~${f}` : String(i).padStart(3, '0')
  }
  return files.sort((a, b) => rank(a).localeCompare(rank(b))).map((f) => item(`${dir}/${f}`))
}

export function buildSidebar(): DefaultTheme.SidebarMulti {
  return {
    '/snippets/': [
      {
        text: '工程化',
        collapsed: false,
        items: [
          ...dirItems('snippets/engineering', ['version-input.md', 'version-time.md']),
          item('snippets/dynamic-config.md'),
        ],
      },
      {
        text: '移动端',
        collapsed: false,
        items: dirItems('snippets/mobile', ['sqlite.md', 'apk-certificate.md', 'uni-tabs.md', 'uni-loading.md']),
      },
      {
        text: 'JS',
        collapsed: false,
        items: dirItems('snippets/js', [
          'object.md',
          'array.md',
          'number.md',
          'throttle-debounce.md',
          'deep-clone.md',
          'tree-array.md',
          'date.md',
          'base64.md',
          'query-string.md',
          'console-style.md',
          'websocket.md',
          'flexible-js.md',
        ]),
      },
      {
        text: 'CSS',
        collapsed: false,
        items: dirItems('snippets/css', [
          'center-div.md',
          'grid-layout.md',
          'selectors.md',
          'text-ellipsis.md',
          'nav-frosted.md',
          'label-justify.md',
          'triangle.md',
          'image-filter.md',
          'rem-adapt.md',
          'normalize-css.md',
          'circle-ripple.md',
          'search-expand.md',
          'screen-scale.md',
        ]),
      },
      {
        text: 'HTML',
        collapsed: false,
        items: dirItems('snippets/html'),
      },
    ],
    '/notes/': [
      {
        text: '前端',
        collapsed: false,
        items: [
          item('notes/frontend/html-css.md'),
          item('notes/frontend/sass.md'),
          { text: 'Vue3', collapsed: true, items: dirItems('notes/frontend/vue') },
          item('notes/frontend/nuxt.md'),
        ],
      },
      {
        text: '服务端',
        collapsed: false,
        items: [
          { text: 'Nodejs', collapsed: true, items: dirItems('notes/server/nodejs') },
          { text: 'Python', collapsed: true, items: dirItems('notes/server/python') },
          { text: 'JavaSE', collapsed: true, items: dirItems('notes/java/javase') },
          item('notes/server/linux.md'),
          item('notes/server/redis.md'),
        ],
      },
      {
        text: '数据库',
        collapsed: false,
        items: [item('notes/database/mysql.md')],
      },
      {
        text: 'AI',
        collapsed: false,
        items: [item('notes/ai/ai.md')],
      },
    ],
    '/configs/': [
      {
        text: '配置',
        items: dirItems('configs', ['vite.md', 'iconify.md', 'axios.md', 'nginx.md', 'cssrem.md', 'prettier.md']),
      },
    ],
  }
}
