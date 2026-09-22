import { defineConfig } from 'vitepress'
import { imageDimensions } from './plugins/image-dimensions'
import { buildSidebar } from './sidebar'

const base = '/snippet-docs/'

/**
 * minisearch 自定义分词：默认分词只按拉丁词边界切分，中文整句会成为一个
 * token 导致搜不到。这里将中文拆为单字 + 二字滑窗，英文/数字保持按词切分。
 */
function tokenize(text: string): string[] {
  const tokens: string[] = []
  for (const word of text.split(/[^\p{L}\p{N}]+/u)) {
    if (!word) continue
    if (/[一-鿿]/.test(word)) {
      for (let i = 0; i < word.length; i++) {
        tokens.push(word[i])
        if (i < word.length - 1) tokens.push(word.slice(i, i + 2))
      }
    } else {
      // 保留完整词，同时按驼峰边界拆分（GetQueryString → get/query/string），
      // 使前缀搜索能命中词中段（如 "quer" 匹配 "query"）
      const lower = word.toLowerCase()
      tokens.push(lower)
      for (const part of word.split(/(?<=[a-z\d])(?=[A-Z])/)) {
        const p = part.toLowerCase()
        if (p !== lower) tokens.push(p)
      }
    }
  }
  return tokens
}

export default defineConfig({
  base,
  lang: 'zh-CN',
  appearance: true,
  title: 'SnippetDocs',
  description: '代码片段、配置备忘与学习笔记',
  sitemap: { hostname: 'https://z1130.github.io/snippet-docs/' },
  markdown: {
    codeCopyButtonTitle: '复制代码',
    // 为本地图片注入真实宽高 + 懒加载，避免锚点定位后布局偏移
    config: (md) => md.use(imageDimensions, { base }),
  },
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]],
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: '代码片段', link: '/snippets/css/center-div' },
      { text: '配置备忘', link: '/configs/nginx' },
      { text: '学习笔记', link: '/notes/frontend/html-css' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/z1130/snippet-docs' }],
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳转到内容',
    notFound: {
      title: '页面不存在',
      quote: '你访问的页面可能已被移动、删除或从未存在过。',
      linkText: '返回首页',
      linkLabel: '返回首页',
    },
    sidebar: buildSidebar(),
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: { tokenize },
          searchOptions: { combineWith: 'AND' },
        },
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '重置搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有相关结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '回车键',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc 键',
                },
              },
            },
          },
        },
      },
    },
    outline: {
      label: '页面导航',
      // 笔记类页面以 h3/h4 为主标题，加深到 h4 保证页面导航有内容
      level: [2, 4],
    },
  },
})
