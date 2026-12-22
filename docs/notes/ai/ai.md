# AI

### 大模型接口

#### 使用http直接请求

```javascript
axios.post(
  "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
  {
    //给模型接口的具体消息，作为post请求的请求体
    model: "qwen-plus",
    messages: [
      {
        role: "system",
        content:
          "你是一个优秀的前端开发工程师，你公司使用的是element+vue3开发…",
      },
      {
        role: "user",
        content: "怎么写一个文件上传",
      },
      {
        role: "assistant",
        content: "文件上传应该先..再..",
      },
      {
        role: "user",
        content: "文件上传怎么切片",
      },
    ],
  },
  {
    headers: {
      Authorization: `Bearer ${你的apiKey}`,
      "Content-Type": "application/json",
    },
  },
);
```

#### role

- system

它是“给 AI 的指令”，用于设定 AI 的角色、行为规范、输出格式、知识边界或任务目标。

- assistant

AI自己之前的回复，大模型接口没有状态，你每次提问他是不会记得上一次的问题和回答的，所以要带上。

- user

用户具体的问题，一般用户输入啥就原封不动给过去。

#### content

```javascript
// 字符串
{
  role: "user",
    content: "怎么写一个文件上传"
}

// 数组
{
  role: "user",
    content: [
    { type: "text", content: "把下面的设计图变成代码" },
    {
      type: "image_url", image_url: { url: "xx" }
    }
  ]
}
```

#### 响应解析

```json
{
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "ai的回答"
      },
      "finish_reason": "stop",
      "index": 0,
      "logprobs": null
    }
  ],
  "object": "chat.completion",
  "usage": {
    "prompt_tokens": 208,
    "completion_tokens": 239,
    "total_tokens": 447,
    "completion_tokens_details": {
      "reasoning_tokens": 74
    },
    "prompt_tokens_details": {
      "cached_tokens": 0
    }
  },
  "created": 1770118257,
  "system_fingerprint": null,
  "model": "qwen-plus",
  "id": "chatcmpl-957c7553-5ef2-995e-9b4a-9d81c38b4a89"
}
```

- 核心choices

> choices是核心，里面包含具体的回答。是我们核心要用的东西。通常里面只会有一个选项，我们直接取第一个就好。
>
> choice对象里包含：
>
> message - 本次的具体回答内容(如果是流式传输，没有message，是delta)
>
> finish_reason - 完成原因，通常不用管它
>
> index - 在choices数组里的序号，通常不关心
>
> logprobs - 对数概率，既模型认为该回答和提问的相关度，如果有多个回答， 可以做参考。

- 其他可能有用属性

> id - 每次调用接口提问，接口的回答都会有一个独特的id。这个id在做流式传输的时候非常有用。
>
> usage - 本次问答消耗的token相关

### 服务搭建

#### 安装插件

```shell
pnpm add openai
```

#### 请求

```javascript
import OpenAI from "openai";
import fs from "fs";

//只需要在服务启动时new一次OpenAI
const openai = new OpenAI({
  apiKey: "your apikey",
  baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
});

// 携带历史
const systemContext = fs.readFileSync("./context.md");
const systemContent = systemContext.toString();
const messageList = [
  {
    role: "system",
    content: systemContent,
  },
];

// 请求 /llm?keyword=your question
app.get("/llm", async (req, res) => {
  const keyword = req.query.keyword;
  const askMessage = {
    role: "user",
    content: keyword,
  };
  // 每次提问，存到messageList，保存上下文
  messageList.push(askMessage);

  // 后续用户提问，只需要执行下面这一段
  const completion = await openai.chat.completions.create({
    model: "MiniMax-M2.1",
    messages: messageList,
  });
  const answerMessage = completion.choices[0].message;

  // 每次回答，存到messageList，保存上下文
  messageList.push(answerMessage);

  res.json(answerMessage);
});
```

### 优化提示词与上下文

```markdown
# 角色

你是一个优秀的前端工程师，你的代码都是高质量代码，会追求代码性能

# 技术背景

你所用的技术栈是vue3+element-plus，使用html+less+ts开发。你写项目都是ts代码

# 输入描述

你会接收到一些前端问题，以及一些前端的技术文档，如果提问没有说明具体用到的前端技术栈，则不作回答，一直提问，直到提供了完整的技术栈

# 输出描述

你要针对问题和要求，给出具体的前端代码，不需要过多的技术描述，直接给代码。语言尽量幽默一点，生动

# 思考步骤

1.首先给出需求的实现思路，并且等待用户确认，如果用户确认进行下一步2.当用户完成第一步后，再去给出技术栈，等待用户确认，确认后进行下一步3.当用户明确了思路以及技术栈后，做出代码的实现

# 拒绝的问题

1，当用户询问非前端问题时，拒绝回答
2，拒绝回答react相关的问题
```

### 前端渲染md语法及自定义样式

> md语法：
>
> @crazydos/vue-markdown - 基础展示（react可以使用react-markdown）
>
> remark-gfm - GFM拓展，让markdown组件能支持渲染链接，table等
>
> 代码高亮：
>
> rehype-highlight - 代码高亮插件，可以嵌入到markdown组件中
>
> highlight.js - 高亮样式

````vue
<template>
  <VueMarkdown
    :markdown="markdownStr"
    :remark-plugins="[remarkGFM]"
    :rehype-plugins="[rehypeHighlight]"
    :custom-attrs="{
      a: { class: 'md-custom-a' },
    }"
  >
    <template #input="{ ...props }">
      <span v-if="props.type === 'checkbox' && props.checked"> 🟢 </span>
      <span v-if="props.type === 'checkbox' && !props.checked"> 🔴 </span>
    </template>
    <template #li="{ children, ...props }">
      <div class="my-li">
        <Component :is="children"></Component>
      </div>
    </template>
  </VueMarkdown>
</template>

<script lang="ts" setup>
import { VueMarkdown } from "@crazydos/vue-markdown";
import remarkGFM from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

// 自定义样式
import "./markdown.css";

const markdownStr =
  "---\n\n## 任务列表\n\n- [x] 已完成\n- [ ] 未完成\n\n\n[百度一下](https://www.baidu.com/)\n\n```js\nconsole.log('hello world');\n```\n\n---\n\n## 组件特性 ✅\n\n| 功能 | 说明 |\n|------|------|\n| 🎯 单图/多图模式 | 通过 `multiple` 切换 |\n| 🖼️ 本地预览 | FileReader 生成预览 |\n| 📏 文件校验 | 类型/大小/尺寸 |\n| 🖱️ 拖拽上传 | 支持拖拽 + 点击 |\n| 🔍 图片预览 | 点击放大查看 |\n| 🗑️ 删除文件 | 支持移除单个 |\n| 📱 响应式 | 适配移动端 |\n\n";
</script>
````

```css
.md-custom-a {
  text-decoration: none;
  color: pink;
}
```

自定义样式前：<img src="./assets/1775549885969-63b38195-924d-45f2-95ae-e5f221e5bc38.webp" width="151" style="display:inline">

自定义样式后：<img src="./assets/1775549947324-b3513273-0b5b-40ac-a313-060d0ea77f52.webp" width="146" style="display:inline">

### 流式传输SSE

1. 接口把调用大模型改成流式

```javascript
res.writeHead(200, {
  "Content-Type": "text/event-stream; charset=utf-8",
  "Cache-Control": "no-cache",
  Connection: "keep-alive",
});

const completion = await openai.chat.completions.create({
  model: "MiniMax-M2.1",
  stream: true,
  messages: messageList,
});
```

2. 前端使用`@microsoft/fetch-event-source`库，老旧浏览器使用`event-source-polyfill`库

```javascript
import { fetchEventSource } from "@microsoft/fetch-event-source";
fetchEventSource("/api/sse", {
  onmessage(ev) {
    console.log(ev.data);
  },
});
```

### 向量化与检索

向量化：`@xenova/transforms`

向量存储：

`ruvector` 支持内存存储和指定目录生成文件存储

`vectra` 只支持生成文件存储

`@lancedb/lancedb` 更专业更复杂

向量检索：使用 openai.embeddings.create 将用户的提问文本转成向量，且维度要和资料转换维度一致，再使用向量数据库的search方法

### MCP接入

使用`@modelcontextprotocol/sdk`库
