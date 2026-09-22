### HTTP协议
#### 创建HTTP服务
```javascript
//1. 导入 http 模块
const http = require('http');
//2. 创建服务对象 create 创建 server 服务
// request 意为请求. 是对请求报文的封装对象, 通过 request 对象可以获得请求报文的数据
// response 意为响应. 是对响应报文的封装对象, 通过 response 对象可以设置响应报文
const server = http.createServer((request, response) => {
	response.end('Hello HTTP server');
});
//3. 监听端口, 启动服务
server.listen(9000, () => {
	console.log('服务已经启动, 端口 9000 监听中...');
});
```

:::info
1. 响应内容中文乱码的解决办法

`response.setHeader('content-type','text/html;charset=utf-8')`

2. HTTP 协议默认端口是`80`；HTTPS 协议的默认端口是`443`

:::

#### 获取 HTTP 请求报文
想要获取请求的数据，需要通过`request`对象

| 含义 | 语法 | 重点掌握 |
| --- | --- | --- |
| 请求方法 | request.method | * |
| 请求路径 | request.url | * |
| URL 路径 | require('url').parse(request.url).pathname | * |
| URL 查询字符串 | require('url').parse(request.url, true).query | * |
| 请求头 | request.headers | * |
| 请求体 | request.on('data', function(chunk){})<br/>request.on('end', function(){}); | |
| 请求版本 | request.httpVersion | |


注意事项：

1. request.url 只能获取路径以及查询字符串，无法获取 URL 中的域名以及协议的内容
2. request.headers 将请求信息转化成一个对象，并将属性名都转化成了『小写』
3. 关于路径：如果访问网站的时候，只填写了 IP 地址或者是域名信息，此时请求的路径为『 / 』
4. 关于 favicon.ico：这个请求是属于浏览器自动发送的请求

#### 设置 HTTP 响应报文
| 作用 | 语法 |
| --- | --- |
| 设置响应状态码 | response.statusCode |
| 设置响应状态描述 | response.statusMessage（`用的非常少`） |
| 设置响应头信息 | response.setHeader('头名', '头值') |
| 设置响应体 | response.write('xx')<br/>response.end('xxx') |


:::info
write 和 end 的两种使用情况：

**// 1. write 和 end 的结合使用 响应体相对分散**

response.write('xx'); 

response.write('xx'); 

response.write('xx'); 

response.end(); **// 每一个请求，在处理的时候必须要执行 end 方法的**

**// 2. 单独使用 end 方法 响应体相对集中**

response.end('xxx');

:::

#### 设置资源类型(mime类型)
> 媒体类型（通常称为 Multipurpose Internet Mail Extensions 或 MIME 类型 ）是一种标准，用来表示文档、
>
> 文件或字节流的性质和格式。
>

::: tip
mime 类型结构： [type]/[subType]

例如： text/html text/css image/jpeg image/png application/json

:::

HTTP 服务可以设置响应头 Content-Type 来表明响应体的 MIME 类型，浏览器会根据该类型决定如何处理

资源，下面是常见文件对应的 mime 类型：

::: tip
html: 'text/html',

css: 'text/css',

js: 'text/javascript',

png: 'image/png',

jpg: 'image/jpeg',

gif: 'image/gif',

mp4: 'video/mp4',

mp3: 'audio/mpeg',

json: 'application/json'

:::

:::info
对于未知的资源类型，可以选择`application/octet-stream`类型，浏览器在遇到该类型的响应

时，会对响应体内容进行独立存储，也就是我们常见的`下载`效果

:::
