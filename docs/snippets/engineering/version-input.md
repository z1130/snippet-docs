---
outline: deep
---

# 打包时自定义输入版本号

### vite
1. 在`package.json`同级目录，新建`version-input.js`文件

```javascript
import fs from "fs/promises";
import path from "path";
import { createInterface } from "readline";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const readline = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const packageJsonPath = path.resolve(__dirname, "package.json");

// 包装询问版本号的函数，允许递归调用以支持重新输入
const askVersion = () => {
  readline.question("请输入版本号: ", async version => {
    if (!version.trim()) {
      console.error("版本号不能为空，请输入有效的版本号。");
      return askVersion(); // 递归调用，重新询问用户输入
    }

    if (!isValidVersion(version)) {
      console.error("版本号格式无效，请输入格式如: 1.0.0 或 1.0.0.(a | b | c | d | ... | z)");
      return askVersion(); // 递归调用，重新询问用户输入
    }

    readline.close();

    try {
      const data = await fs.readFile(packageJsonPath, "utf8");
      const packageJson = JSON.parse(data);
      packageJson.version = handleVersion(version);
      packageJson.front_version = version;
      packageJson.front_packaging_time = Date.now();
      await fs.writeFile(packageJsonPath, JSON.stringify(packageJson, null, 2));
      console.log(`version 已成功更新为: ${packageJson.version}`);
      console.log(`front_version 已成功更新为: ${version}`);
      console.log(`front_packaging_time 已成功更新为: ${packageJson.front_packaging_time}`);
    } catch (error) {
      console.error("处理package.json时发生错误:", error.message);
    }
  });
};

// 将 2.9.0.a 处理成 2.9.0
const handleVersion = version => {
  const arr = version.split(".");
  return arr.slice(0, 3).join(".");
};

// 验证版本号格式
const isValidVersion = version => {
  // 匹配 x.y.z 或 x.y.z.a、x.y.z.b、x.y.z.c、x.y.z.d.... 这样的格式
  const regex = /^\d+\.\d+\.\d+(\.[a-z])?$/;
  return regex.test(version);
};

// 开始询问用户版本号
askVersion();
```

2. 在`package.json`中更新脚本

```json
"scripts": {
  "prebuild": "node version-input.js",
  "build": "vite build"
},
```

### webpack/vue-cli
1. 在`package.json`同级目录，新建`scripts/version-input.js`文件

```javascript
const readline = require('readline')
const fs = require('fs')
const path = require('path')
const packageJsonPath = path.resolve(__dirname, '../package.json')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

// 包装询问版本号的函数，允许递归调用以支持重新输入
const askVersion = () => {
  rl.question('请输入版本号: ', version => {
    if (!version.trim()) {
      console.error('版本号不能为空，请输入有效的版本号。')
      return askVersion() // 递归调用，重新询问用户输入
    }

    if (!isValidVersion(version)) {
      console.error('版本号格式无效，请输入格式如: 1.0.0 或 1.0.0.(a | b | c | d | ... | z)')
      return askVersion() // 递归调用，重新询问用户输入
    }

    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
      packageJson.version = handleVersion(version)
      packageJson.front_version = version
      fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2))
      console.log(`version 已成功更新为: ${packageJson.version}`)
      console.log(`front_version 已成功更新为: ${version}`)
      rl.close()
      process.exit(0) // 成功退出
    } catch (error) {
      console.error(`处理package.json时发生错误: ${error.message}`)
      rl.close()
      process.exit(1) // 失败退出
    }
  })
}

// 将 2.9.0.a 处理成 2.9.0
const handleVersion = version => {
  const arr = version.split('.')
  return arr.slice(0, 3).join('.')
}

// 验证版本号格式
const isValidVersion = version => {
  // 匹配 x.y.z 或 x.y.z.a、x.y.z.b、x.y.z.c、x.y.z.d.... 这样的格式
  const regex = /^\d+\.\d+\.\d+(\.[a-z])?$/
  return regex.test(version)
}
// 开始询问用户版本号
askVersion()
```

2. 在package.json中添加实际的构建脚本build:actual

::: info
请将your-actual-build-command-here替换为您实际用于构建项目的命令，比如webpack、vue-cli-service build等！
:::

```json
{
  "scripts": {
    "build": "node scripts/version-input.js && npm run build:actual",
    "build:actual": "your-actual-build-command-here"
  },
  "scripts-prepend-node-path": "true"
}
```

<style scoped>
/* 隐藏 info 容器默认的 "INFO" 标题，仅保留背景框 */
.custom-block.info .custom-block-title {
  display: none;
}
/* 淡蓝色提示框，覆盖 VitePress 默认的 info 灰底色 */
.custom-block.info {
  padding-top: 8px;
  --vp-custom-block-info-bg: #eef4ff;
  --vp-custom-block-info-border: #c4d9fb;
  --vp-custom-block-info-code-bg: #e2ecfd;
}
/* 暗色模式下的对应色 */
.dark .custom-block.info {
  --vp-custom-block-info-bg: #182743;
  --vp-custom-block-info-border: #2c4a7c;
  --vp-custom-block-info-code-bg: #22334f;
}
</style>
