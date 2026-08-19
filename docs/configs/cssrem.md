# cssrem（px to rem & rpx & vw）

一个 px 与 rem 单位互转的 VSCode 插件的配置文件，且支持 WXSS 微信小程序。

配置位置有两种：

- **项目根目录的 `.cssrem` 文件**（优先级最高）
- **全局配置**：VSCode `settings.json`

项目根目录新建 `.cssrem` 文件，配置如下（无需前缀）：

```json
{
  "rootFontSize": 192, // 基准font-size（单位：px），默认16px
  "fixedDigits": 4, // 保留小数点最大长度，默认4
  "vw": true, // 是否启用vw支持，默认false
  "vwDesign": 1920 // 规定设计稿宽度（一般等同于浏览器视口宽度），默认750
}
```

全局配置写在 VSCode `settings.json` 中，需带 `cssrem.` 前缀：

```json
{
  "cssrem.rootFontSize": 192,
  "cssrem.fixedDigits": 4,
  "cssrem.vw": true,
  "cssrem.vwDesign": 1920
}
```

