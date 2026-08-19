import fs from 'node:fs'
import path from 'node:path'
import { imageSize } from 'image-size'
import type MarkdownIt from 'markdown-it'

// 尺寸缓存：同一图片在构建期可能被多页引用，只读一次磁盘
const sizeCache = new Map<string, { width: number; height: number } | null>()

function getSize(absPath: string) {
  if (!sizeCache.has(absPath)) {
    let size: { width: number; height: number } | null = null
    try {
      const { width, height } = imageSize(fs.readFileSync(absPath))
      if (width && height) size = { width, height }
    } catch {
      // 文件不存在或格式不支持时静默跳过，不阻塞构建
    }
    sizeCache.set(absPath, size)
  }
  return sizeCache.get(absPath)
}

/** 解析本地图片尺寸；外链 / data URI 返回 null */
function resolveSize(src: string, env: { path?: string; relativePath?: string }, base: string) {
  if (!env?.path || /^(https?:)?\/\//.test(src) || src.startsWith('data:')) return null
  const rel = decodeURIComponent(src.split(/[?#]/)[0])
  let abs: string
  if (rel.startsWith('/')) {
    // 根绝对路径指向 <srcDir>/public（VitePress 可能已自动补过 base 前缀，需先剥掉）。
    // 注意：不能在这里用 import.meta.url 推导 public 目录——VitePress 加载配置时会把
    // 本文件打包进临时产物，import.meta.url 不再指向源码位置。改用 env 中的页面路径反推。
    if (!env.relativePath) return null
    const p = rel.startsWith(base) ? rel.slice(base.length) : rel.slice(1)
    const depth = env.relativePath.split('/').length - 1
    const srcDir = path.resolve(path.dirname(env.path), ...Array(depth).fill('..'))
    abs = path.resolve(srcDir, 'public', p)
  } else {
    abs = path.resolve(path.dirname(env.path), rel)
  }
  return getSize(abs)
}

/**
 * markdown-it 插件：为本地图片注入真实宽高 + 懒加载。
 * 解决长文档锚点跳转后图片异步加载导致的布局偏移（CLS），
 * 同时让浏览器安全地懒加载视口外图片，加快页面进入速度。
 *
 * 覆盖两种写法：
 * 1. markdown 语法 ![alt](src) —— 重写 image 渲染规则
 * 2. 原始 HTML <img src> —— 改写 html_block / html_inline token
 *    （笔记中含大量手写 <img width="N"> 控制显示宽度的标签，
 *     按原图宽高比换算注入对应 height，防止加载时高度从 0 跳变）
 */
export function imageDimensions(md: MarkdownIt, opts?: { base?: string }): void {
  const base = opts?.base ?? '/'

  // 1. markdown 图片语法
  const defaultRender =
    md.renderer.rules.image ??
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const src = token.attrGet('src')
    if (src && !token.attrGet('width')) {
      const size = resolveSize(src, env, base)
      if (size) {
        token.attrSet('width', String(size.width))
        token.attrSet('height', String(size.height))
        token.attrSet('loading', 'lazy')
        token.attrSet('decoding', 'async')
      }
    }
    return defaultRender(tokens, idx, options, env, self)
  }

  // 2. 原始 HTML <img> 标签
  const processHtml = (html: string, env: { path?: string }) =>
    html.replace(/<img\b[^>]*>/gi, (tag) => {
      if (/\bheight\s*=/i.test(tag)) return tag // 已有高度，无偏移风险
      const srcMatch = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)
      if (!srcMatch) return tag
      const size = resolveSize(srcMatch[1], env, base)
      if (!size) return tag

      // 标签已写 width（显示宽度）时按宽高比换算 height；否则注入原始宽高
      const wMatch = tag.match(/\bwidth\s*=\s*["']?(\d+)/i)
      const height = wMatch
        ? Math.round((parseInt(wMatch[1], 10) * size.height) / size.width)
        : size.height
      const width = wMatch ? '' : ` width="${size.width}"`
      return tag.replace(/<img\b/i, `<img loading="lazy" decoding="async"${width} height="${height}"`)
    })

  md.core.ruler.push('image-dimensions-html', (state) => {
    for (const token of state.tokens) {
      if (token.type === 'html_block') {
        token.content = processHtml(token.content, state.env)
      } else if (token.type === 'inline' && token.children) {
        for (const child of token.children) {
          if (child.type === 'html_inline') {
            child.content = processHtml(child.content, state.env)
          }
        }
      }
    }
  })
}
