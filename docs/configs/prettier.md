# Prettier

新建 `prettier.config.js` 或者 `.prettierrc.cjs` 或者 `prettier.config.cjs` 文件

```javascript
export default {
  printWidth: 100, // 超过最大值换行
  singleQuote: false, // 使用单引号(true单引号，false双引号)
  semi: true, // 结尾是否使用分号
  arrowParens: "avoid", // 箭头函数单个参数的情况是否省略括号。avoid：省略括号, always：不省略括号
  trailingComma: "all", // 在对象或数组的最后一个元素后面添加尾随逗号
  vueIndentScriptAndStyle: true, // vue文件缩进
};
```
