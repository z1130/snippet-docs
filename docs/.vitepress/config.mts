import { defineConfig } from 'vitepress'
import { imageDimensions } from './plugins/image-dimensions'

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
    sidebar: {
      '/snippets/': [
        {
          text: '工程化',
          collapsed: false,
          items: [
            { text: '打包时自定义输入版本号', link: '/snippets/engineering/version-input' },
            { text: '控制台打印版本打包时间', link: '/snippets/engineering/version-time' },
            { text: '动态配置 API 地址', link: '/snippets/dynamic-config' },
          ],
        },
        {
          text: '移动端',
          collapsed: false,
          items: [
            { text: 'SQLite 本地数据库封装', link: '/snippets/mobile/sqlite' },
            { text: '获取 APK 签名公钥（模数）', link: '/snippets/mobile/apk-certificate' },
            { text: 'tabs 切换组件（滑动定位）', link: '/snippets/mobile/uni-tabs' },
            { text: 'loading 加载组件', link: '/snippets/mobile/uni-loading' },
          ],
        },
        {
          text: 'JS',
          collapsed: false,
          items: [
            { text: '对象方法', link: '/snippets/js/object' },
            { text: '数组方法', link: '/snippets/js/array' },
            { text: '数字方法', link: '/snippets/js/number' },
            { text: '函数节流与防抖', link: '/snippets/js/throttle-debounce' },
            { text: '深拷贝', link: '/snippets/js/deep-clone' },
            { text: '树形结构与数组互转', link: '/snippets/js/tree-array' },
            { text: '日期时间方法', link: '/snippets/js/date' },
            { text: 'Base64 加解密', link: '/snippets/js/base64' },
            { text: 'GetQueryString 传值', link: '/snippets/js/query-string' },
            { text: '控制台带样式打印', link: '/snippets/js/console-style' },
            { text: 'WebSocket 长连接', link: '/snippets/js/websocket' },
            { text: 'flexible.js', link: '/snippets/js/flexible-js' },
          ],
        },
        {
          text: 'CSS',
          collapsed: false,
          items: [
            { text: '居中一个元素', link: '/snippets/css/center-div' },
            { text: '网格布局示例', link: '/snippets/css/grid-layout' },
            { text: 'CSS 选择符运用', link: '/snippets/css/selectors' },
            { text: '文字溢出省略号', link: '/snippets/css/text-ellipsis' },
            { text: '导航栏毛玻璃虚化', link: '/snippets/css/nav-frosted' },
            { text: 'label 文字两端对齐', link: '/snippets/css/label-justify' },
            { text: 'CSS 画三角形', link: '/snippets/css/triangle' },
            { text: '图片滤镜效果', link: '/snippets/css/image-filter' },
            { text: '一行 CSS 适配 rem', link: '/snippets/css/rem-adapt' },
            { text: 'normalize.css', link: '/snippets/css/normalize-css' },
            { text: '圆环发散效果', link: '/snippets/css/circle-ripple' },
            { text: '搜索框聚焦自动变长', link: '/snippets/css/search-expand' },
            { text: '大屏自适应缩放框架', link: '/snippets/css/screen-scale' },
          ],
        },
        {
          text: 'HTML',
          collapsed: false,
          items: [
            { text: '禁止页面的部分操作', link: '/snippets/html/disable-page-actions' },
          ],
        },
      ],
      '/notes/': [
        {
          text: '前端',
          collapsed: false,
          items: [
            { text: 'HTML + CSS', link: '/notes/frontend/html-css' },
            { text: 'SASS', link: '/notes/frontend/sass' },
            { text: 'Vue3', link: '/notes/frontend/vue' },
            { text: 'Nuxt', link: '/notes/frontend/nuxt' },
          ],
        },
        {
          text: '服务端',
          collapsed: false,
          items: [
            { text: 'Nodejs', link: '/notes/server/nodejs' },
            { text: 'Python', link: '/notes/server/python' },
            { text: 'JavaSE', link: '/notes/java/javase' },
            { text: 'Linux', link: '/notes/server/linux' },
            { text: 'Redis', link: '/notes/server/redis' },
          ],
        },
        {
          text: '数据库',
          collapsed: false,
          items: [{ text: 'MySQL', link: '/notes/database/mysql' }],
        },
        {
          text: 'AI',
          collapsed: false,
          items: [{ text: 'AI', link: '/notes/ai/ai' }],
        },
      ],
      '/configs/': [
        {
          text: '配置',
          items: [
            { text: 'Vite', link: '/configs/vite' },
            { text: 'Iconify 图标按需引入', link: '/configs/iconify' },
            { text: 'Axios', link: '/configs/axios' },
            { text: 'Nginx', link: '/configs/nginx' },
            { text: 'cssrem', link: '/configs/cssrem' },
            { text: 'Prettier', link: '/configs/prettier' },
          ],
        },
      ],
    },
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
