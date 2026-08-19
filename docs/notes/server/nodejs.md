# Nodejs

### Buffer
####  创建
1. Buffer.alloc

```javascript
// 创建了一个长度为10字节的Buffer,相当于申请了10个字节的内存空间,每个字节的值为0
let buf = Buffer.alloc(10); // <Buffer 00 00 00 00 00 00 00 00 00 00>
```

2. Buffer.allocUnsafe

```javascript
// 创建了一个长度为10字节的Buffer,buffer中可能存在旧的数据,可能会影响执行结果,所以叫unsafe
let buf = Buffer.allocUnsafe(10); // <Buffer 00 00 00 00 00 00 00 00 00 00>
```

3. Buffer.from

```javascript
// 通过字符串创建Buffer
let buf_1 = Buffer.from('hello') // <Buffer 68 65 6c 6c 6f>
// 通过数组创建Buffer
let buf_2 = Buffer.from([105, 108, 111, 118, 101, 121, 111, 117]) // <Buffer 69 6c 6f 76 65 79 6f 75>
```

#### **与字符串的转化**
我们可以借助`toString`方法将 Buffer 转为字符串

```javascript
let buf = Buffer.from([105, 108, 111, 118, 101, 121, 111, 117])
console.log(buf.toString()) // iloveyou
```

> toString 默认是按照`utf-8`编码方式进行转换的。
>

#### **读写**
Buffer 可以直接通过`[]`的方式对数据进行处理

```javascript
//读取
console.log(buf[1]); // 108
//修改
buf[1] = 97;
//查看字符串结果
console.log(buf.toString()); // iaoveyou
```

> 注意: 
>
> 1. 如果修改的数值超过`255`，则超过 8 位数据会被舍弃 
>
> 2. 一个 utf-8 的字符`一般`占 3 个字节 
>

### fs模块
#### 文件写入
##### writeFile / writeFileSync 写入
语法：

`fs.writeFile(file, data[, options], callback)`

`fs.writeFileSync(file, data[, options])`

```javascript
const fs = require('fs');

fs.writeFile('./座右铭.txt', '三人行，必有我师焉。',
	/* 
		encoding 配置文件编码，例如：uft8、ascii、base64 等等，默认值为：utf8。
		flag 配置文件操作，例如：w（写入模式）、a（追加模式） 等等，默认值为：w。
		mode 配置文件权限，例如：0o666（可读可写）、0o444（只读），默认值为：0o666。
	*/
	{ encoding: 'utf8', flag: 'w', mode: 0o444 },
	err => {
		if (err) {
			console.log(err);
			return;
		}
		console.log('写入成功');
	});
```

```javascript
try {
	fs.writeFileSync('./座右铭.txt', '三人行，必有我师焉。');
} catch (e) {
	console.log(e);
}
```

##### appendFile / appendFileSync 追加写入
语法：

`fs.appendFile(file, data[, options], callback)`

`fs.appendFileSync(file, data[, options])`

```javascript
fs.appendFile('./座右铭.txt', '择其善者而从之，其不善者而改之。', err => {
	if (err) throw err;
	console.log('追加成功')
});
fs.appendFileSync('./座右铭.txt', '\r\n温故而知新, 可以为师矣');
```

##### createWriteStream 流式写入
语法：`fs.createWriteStream(path[, options])`

```javascript
let ws = fs.createWriteStream('./观书有感.txt');

ws.write('半亩方塘一鉴开\r\n');
ws.write('天光云影共徘徊\r\n');
ws.write('问渠那得清如许\r\n');
ws.write('为有源头活水来\r\n');

ws.end();
```

#### 文件读取
##### readFile / readFileSync 读取
语法：

`fs.readFile(path[, options], callback)`

`fs.readFileSync(path[, options])`

```javascript
const fs = require('fs');

fs.readFile('./座右铭.txt', (err, data) => {
	if (err) throw err;
	console.log(data);
});
fs.readFile('./座右铭.txt', { encoding: 'utf8' }, (err, data) => {
	if (err) throw err;
	console.log(data);
});
```

```javascript
const fs = require('fs');

let data = fs.readFileSync('./座右铭.txt');
let data2 = fs.readFileSync('./座右铭.txt', 'utf-8');
```

##### createReadStream 流式读取
语法：`fs.createReadStream(path[, options])`

```javascript
//创建读取流对象
let rs = fs.createReadStream('./观书有感.txt');
//每次取出 64k 数据后执行一次 data 回调
rs.on('data', data => {
	console.log(data);
	console.log(data.length);
});
//读取完毕后, 执行 end 回调
rs.on('end', () => {
	console.log('读取完成')
})
```

#### 文件移动与重命名
在 Node.js 中，我们可以使用`rename`或`renameSync`来移动或重命名`文件或文件夹`

语法：

`fs.rename(oldPath, newPath, callback)`

`fs.renameSync(oldPath, newPath)`

```javascript
fs.rename('./观书有感.txt', './论语/观书有感.txt', (err) => {
	if (err) throw err;
	console.log('移动完成')
});
fs.renameSync('./座右铭.txt', './论语/我的座右铭.txt');
```

#### 文件删除
语法：

`fs.unlink(path, callback)`

`fs.unlinkSync(path)`

```javascript
const fs = require('fs');

fs.unlink('./test.txt', err => {
	if (err) throw err;
	console.log('删除成功');
});
fs.unlinkSync('./test2.txt');
```

#### 文件夹操作
##### mkdir / mkdirSync 创建文件夹
语法：

`fs.mkdir(path[, options], callback)`

`fs.mkdirSync(path[, options])`

```javascript
//异步创建文件夹
fs.mkdir('./page', err => {
	if (err) throw err;
	console.log('创建成功');
});

//递归异步创建
fs.mkdir('./1/2/3', { recursive: true }, err => {
	if (err) throw err;
	console.log('递归创建成功');
});

//递归同步创建文件夹
fs.mkdirSync('./x/y/z', { recursive: true });
```

##### readdir / readdirSync 读取文件夹
语法：

`fs.readdir(path[, options], callback)`

`fs.readdirSync(path[, options])`

```javascript
//异步读取
fs.readdir('./论语', (err, data) => {
	if (err) throw err;
	console.log(data);
});

//同步读取
let data = fs.readdirSync('./论语');
console.log(data);
```

##### rmdir / rmdirSync 删除文件夹
语法：

`fs.rmdir(path[, options], callback)`

`fs.rmdirSync(path[, options])`

```javascript
//异步删除文件夹
fs.rmdir('./page', err => {
	if (err) throw err;
	console.log('删除成功');
});

//异步递归删除文件夹
fs.rmdir('./1', { recursive: true }, err => {
	if (err) {
		console.log(err);
	}
	console.log('递归删除')
});

//同步递归删除文件夹
fs.rmdirSync('./x', { recursive: true })
```

##### stat / statSync 查看资源状态
语法：

`fs.stat(path[, options], callback)`

`fs.statSync(path[, options])`

```javascript
//异步获取状态
fs.stat('./data.txt', (err, data) => {
	if (err) throw err;
	console.log(data);
});

//同步获取状态
let data = fs.statSync('./data.txt');
```

> 结果值对象结构：
>
> + size 文件体积
> + birthtime 创建时间
> + atime 最后访问时间
> + mtime 最后修改时间
> + isFile 检测是否为文件
> + isDirectory 检测是否为文件夹
> + ..........
>

##### 相对路径问题
相对路径：

| 写法 | 含义 |
| --- | --- |
| `./a.txt` | 当前目录下的 a.txt |
| `a.txt` | 等价于上面的写法 |
| `../a.txt` | 当前目录的上一级目录中的 a.txt |


绝对路径：

| 写法 | 含义 |
| --- | --- |
| `D:/test/demo` | windows 系统下的绝对路径 |
| `/usr/bin` | Linux 系统下的绝对路径。<br/>在 windows 下也可以这样写，不过`/`指向当前磁盘的根目录 |


:::info
相对路径中所谓的`当前目录` ，指的是`命令行的工作目录` ，而并非是文件的所在目录 

所以当命令行的工作目录与文件所在目录不一致时，会出现一些 BUG

:::

##### __dirname
`__dirname`保存着`当前文件所在目录的绝对路径`，可以使用 __dirname 与文件名拼接成绝对路径

```javascript
let data = fs.readFileSync(__dirname + '/data.txt');

// 也可以借助内置的path模块进行更好的处理
const path = require('path')
let writePath = path.resolve(__dirname,'./a.txt')
```

> 使用 fs 模块的时候，尽量使用 __dirname 将路径转化为绝对路径，这样可以避免相对路径产生的Bug。
>

### path模块
path模块提供了`操作路径`的功能

| API | 说明 |
| --- | --- |
| path.resolve | 拼接规范的绝对路径`(常用)` |
| path.sep | 获取操作系统的路径分隔符 |
| path.parse | 解析路径并返回对象 |
| path.basename | 获取路径的基础名称 |
| path.dirname | 获取路径的目录名 |
| path.extname | 获得路径的扩展名 |


```javascript
const path = require('path');

//获取路径分隔符
console.log(path.sep);

//拼接绝对路径
console.log(path.resolve(__dirname, 'test'));

let pathname = 'D:/program file/nodejs/node.exe';
//解析路径
console.log(path.parse(pathname));
//获取路径基础名称
console.log(path.basename(pathname))
//获取路径的目录名
console.log(path.dirname(pathname));
//获取路径的扩展名
console.log(path.extname(pathname));
```

### child_process子进程
#### ffmpeg
```javascript
const { execSync } = require("child_process")

// 基本格式转换
execSync("ffmpeg -i study.mp4 study.gif", { stdio: "inherit" })

// 提取音频
execSync("ffmpeg -i study.mp4 study.mp3", { stdio: "inherit" })

// 裁剪视频「-ss 60 -to 80」表示从第60s裁剪到第80s
execSync("ffmpeg -ss 60 -to 80 -i study.mp4 study2.mp4", { stdio: "inherit" })

// 加水印「-vf drawtext=text='测试水印':fontsize=30:fontcolor=green:x=300:y=300」
execSync(
  "ffmpeg -i study.mp4 -vf drawtext=text='测试水印':fontsize=30:fontcolor=green:x=100:y=100 study2.mp4",
  { stdio: "inherit" }
)

// 删除水印
execSync("ffmpeg -i study2.mp4 -vf delogo=w=120:h=30:x=100:y=100 study3.mp4", {
  stdio: "inherit",
})
```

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

:::tips
mime 类型结构： [type]/[subType]

例如： text/html text/css image/jpeg image/png application/json

:::

HTTP 服务可以设置响应头 Content-Type 来表明响应体的 MIME 类型，浏览器会根据该类型决定如何处理

资源，下面是常见文件对应的 mime 类型：

:::tips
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

### 邮件服务
```yaml
user: zhyun1130@foxmail.com
pass: rcrissxwjhvobbdf
```

```javascript
import nodemailer from "nodemailer"
import yaml from "js-yaml"
import fs from "node:fs"
import url from "node:url"
import http from "node:http"

const mailConfig = yaml.load(fs.readFileSync("./mail.yaml", "utf-8"))

// 初始化邮件服务
const transport = nodemailer.createTransport({
  service: "qq",
  host: "smtp.qq.com",
  port: 465,
  secure: true, //是否要使用https
  auth: {
    user: mailConfig.user, //邮箱账号
    pass: mailConfig.pass, //邮箱密码/授权码
  },
})

const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url)
  const { method } = req
  if (method === "POST" && pathname === "/send/mail") {
    // 发送邮件
    let data = ""
    // 回调返回的是一个个片段，我们将其拼接起来为整体
    req.on("data", (chunk) => {
      data += chunk
    })
    req.on("end", () => {
      const { to, subject, text } = JSON.parse(data)
      transport.sendMail({
        from: mailConfig.user,
        to,
        subject,
        text,
      })
      res.end("邮件发送成功")
    })
  }
})

server.listen(3000, () => {
  console.log("3000端口已经启动")
})

```

```bash
 POST http://localhost:3000/send/mail HTTP/1.1
 Content-Type: application/json
 {
   "to":"zhyun1130@foxmail.com",
   "subject":"测试邮件发送功能",
   "text":"我是nodejs，我为自己代言"
 }
```

### Express框架
#### 路由的使用
`app.<method>(path，callback)`

#### 获取请求参数
```javascript
//导入 express
const express = require('express');
//创建应用对象
const app = express();
//获取请求的路由规则
app.get('/request', (req, res) => {
	//1. 获取报文的方式与原生 HTTP 获取方式是兼容的
	console.log(req.method);
	console.log(req.url);
	console.log(req.httpVersion);
	console.log(req.headers);
	//2. express 独有的获取报文的方式
	//获取查询字符串
	console.log(req.query); // 『相对重要』
	// 获取指定的请求头
	console.log(req.get('host'));
	res.send('请求报文的获取');
});
//启动服务
app.listen(3000, () => {
	console.log('启动成功....')
})
```

#### 获取路由参数
路由参数指的是`URL 路径中的参数(数据)`

```javascript
app.get('/:id.html', (req, res) => {
	res.send('商品详情, 商品 id 为' + req.params.id);
});
```

#### 响应设置
```javascript
//获取请求的路由规则
app.get("/response", (req, res) => {
	//1. express 中设置响应的方式兼容 HTTP 模块的方式
	res.statusCode = 404;
	res.statusMessage = 'xxx';
	res.setHeader('abc', 'xyz');
	res.write('响应体');
	res.end('xxx');
	//2. express 的响应方法
	res.status(500); //设置响应状态码
	res.set('xxx', 'yyy');//设置响应头
	res.send('中文响应不乱码');//设置响应体
	//连贯操作
	res.status(404).set('xxx', 'yyy').send('你好朋友')
	//3. 其他响应
	res.redirect('http://atguigu.com')//重定向
	res.download('./package.json');//下载响应
	res.json();//响应 JSON
	res.sendFile(__dirname + '/home.html') //响应文件内容
});
```

#### 全局中间件
```javascript
let recordMiddleware = function (req, res, next) {
	//实现功能代码
	//.....
	//执行next函数(当如果希望执行完中间件函数之后，仍然继续执行路由中的回调函数，必须调用next)
	next();
}
```

```javascript
app.use(recordMiddleware);
// 或
app.use(function (req, res, next) {
  console.log('定义第一个中间件');
  next();
})
```

```javascript
app.use(function (req, res, next) {
  console.log('定义第一个中间件');
  next();
})
app.use(function (req, res, next) {
  console.log('定义第二个中间件');
  next();
})
```

#### 路由中间件
```javascript
app.get('/路径',`中间件函数`,(req,res)=>{});
app.get('/路径',`中间件函数1`,`中间件函数2`,(req,res)=>{});
```

#### 中间件实例应用
##### 静态资源中间件
```javascript
// 引入express框架
const express = require('express');
// 创建服务对象
const app = express();
// 静态资源中间件的设置，将当前文件夹下的public目录作为网站的根目录，访问时无需加"/public"
// 如果想自定义路径，则可以写出 app.use("/public",express.static('./public'));
app.use(express.static('./public'));

// 如果访问的内容经常变化，还是需要设置路由
// 但是，在这里有一个问题，如果public目录下有index.html文件，单独也有index.html的路由，
// 则谁书写在前，优先执行谁
app.get('/index.html', (request, response) => {
	respsonse.send('首页');
});
// 监听端口
app.listen(3000, () => {
	console.log('3000 端口启动....');
});
```

:::info
注意事项:

1. index.html 文件为默认打开的资源
2. 如果静态资源与路由规则同时匹配，谁先匹配谁就响应
3. 路由响应动态资源，静态资源中间件响应静态资源

:::

##### 解析请求体
使用`express.urlencoded`和`express.json`中间件解析请求体。

```javascript
//处理 querystring 格式的请求体
let urlParser = express.urlencoded({extended:false}); 
//处理 JSON 格式的请求体
let jsonParser = express.json();
```

设置路由中间件，然后使用`request.body`来获取请求体数据。

```javascript
app.post('/login', urlParser, (request,response)=>{
  //获取请求体数据
  //console.log(request.body);
  //用户名
  console.log(request.body.username);
  //密码
  console.log(request.body.userpass); 
  response.send('获取请求体数据');
});
```

获取到的请求体数据：`{ username: 'admin', userpass: '123456' }`

##### 设置响应头
```javascript
 app.use('*',(req,res,next)=>{
   // 这里我们设置的是Origin(固定的某个源，也就是IP或网址)
   // 还可以设置为 * (相当于全部放开，所有人都可以访问，有点危险)
   res.setHeader('Access-Control-Allow-Origin','http://localhost:5500')
   // 默认情况下只支持GET，POST，HEAD，OPTIONS等方式
   res.setHeader('Access-Control-Allow-Methods', 'PUT,DELETE,PATCH')
   // 因为 application/json 不属于cors范畴需要手动支持
   res.setHeader("Access-Control-Allow-Headers", "Content-Type")
   next()
 })
```

#### 自定义响应头
```javascript
app.get('/info', (req, res) => {
	res.set('abc', '888888')
	// 后端抛出该响应头
	res.setHeader('Access-Control-Expose-Headers', 'abc')
	res.json({
		code: 200
	})
})
```

```javascript
fetch('http://localhost:3000/info').then(res => {
	const headers = res.headers
	console.log(headers.get('abc'))
	return res.json()
}).then(res => {
	console.log(res)
})
```

#### Router 管理路由
```javascript
//1. 导入 express
const express = require('express');
//2. 创建路由器对象
const router = express.Router();
//3. 在 router 对象身上添加路由
router.get('/', (req, res) => {
	res.send('首页');
})
router.get('/cart', (req, res) => {
	res.send('购物车');
});
//4. 暴露
module.exports = router;
```

```javascript
const express = require('express');
const app = express();
//5.引入子路由文件
const homeRouter = require('./routes/homeRouter');
//6.设置和使用中间件
app.use(homeRouter);
app.listen(3000, () => {
	console.log('3000 端口启动....');
})
```

#### EJS 模板引擎
##### EJS 初体验
+ `pnpm i ejs`
+ 模板文件：/pages/student.ejs中使用特定的ejs语法

```javascript
<h1>学校名称：<%=school %></h1>
```

+ 代码示例

```javascript
const express = require('express')
const { resolve } = require('path')
const app = express()

app.get('/students', (req, res) => {
	let school = '尚硅谷'
	// 在获取ejs模板绝对路径
	const fileUrl = resolve(__dirname, './pages/students.ejs')
	// 渲染绝对路径对应的【.ejs】文件为【.html】文件，且解析过程中使用school数据
	res.render(fileUrl, { school })
})

app.listen(8099, () => {
	console.log('服务器启动成功！')
})
```

##### EJS 全局配置
```javascript
const express = require('express')
const app = express()

// 配置模板引擎
app.set('view engine', 'ejs')
// 配置模板位置
app.set('views', './pages')

app.get('/students', (req, res) => {
	// 数据
	let school = '尚硅谷'
	// 解析过程中使用school数据
	res.render('students', { school })
})

app.listen(8088, () => {
	console.log('服务器启动成功！')
})
```

##### EJS 常用语法
```javascript
<% code %>
```

```javascript
<body>
  <h1>学校名称：<%=school %> </h1>
  <h2>学生列表：</h2>
  <ul>
    <% subject.forEach(item=> { %>
      <li>
        <%= item %>
      </li>
      <% }); %>
  </ul>
</body>
```

```javascript
<%= code %>
```

```javascript
<%- code %>
```

### SSE技术(单工通讯)
Server-Sent Events（SSE）是一种在客户端和服务器之间实现单向事件流的机制，允许服务器主动向客户端发送事件数据。在 SSE 中，可以使用自定义事件（Custom Events）来发送具有特定类型的事件数据。

`webSocket属于全双工通讯，也就是前端可以给后端实时发送，后端也可以给前端实时发送`

`SSE属于单工通讯，后端可以给前端实时发送`

```javascript
app.get("/sse", (req, res) => {
  // 设置sse响应头
  res.setHeader("Content-Type", "text/event-stream")
  setInterval(() => {
    // 设置事件名称event，不写默认就是 message
    res.write('event: haha\n')
    // 设置发送的数据data，发送当前时分秒
    res.write(`data: ${new Date().toLocaleTimeString()}\n\n`)
  }, 1000)
})
```

```javascript
const sse = new EventSource('http://127.0.0.1:3000/sse')

// 默认是 message
// sse.addEventListener("message", (event) => {
//     console.log(event.data)
// })
sse.addEventListener("haha", (event) => {
    console.log(event.data)
})
```

### 数据库
#### 数据库
```sql
// 创建数据库
create database <库>;

// 避免重复创建报错的问题
create database if not exists <库>;

// 添加字符集 utf-8
create database <库> default character set = 'utf8mb4';

// 删除库
drop database <库>;
```

#### 数据表
:::info
`NOT NULL`：不能为空

`AUTO_INCREMENT`：自增

`PRIMARY KEY`：设为主键

`COMMENT`：注释

`DEFAULT CURRENT_TIMESTAMP`：自动填充创建时间

:::

```sql
// 创建表
CREATE TABLE `user`(
	id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
	name VARCHAR(100) COMMENT "姓名",
	age INT COMMENT "年龄",
	address VARCHAR(255) COMMENT "姓名",
	create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT "创建时间"
) COMMENT "用户表";

// 修改表名
ALTER TABLE <表> RENAME <新表>;

// 增加列
ALTER TABLE <表> Add COLUMN <列> VARCHAR(200) ;

// 删除列
ALTER TABLE <表> DROP COLUMN <列>;

// 编辑列
ALTER TABLE <表> MODIFY COLUMN <列> VARCHAR(255) NULL COMMENT <注释>;
```

#### 查询
```sql
// 查询单个列
SELECT <字段> FROM <表>;
// 查询多个列，逗号隔开即可
SELECT <字段1>,<字段2>,<字段3> FROM <表>;

// 列的别名 as
SELECT <字段1> as <字段1别名>,<字段2> as <字段2别名> FROM <表>;

// 排序 desc:降序(从大到小)  asc:升序(从小到大)
SELECT * FROM <表> ORDER BY <字段> DESC;

// 限制查询结果 
// limit [开始行] [限制条数]
// 使用limit的时候是从0开始的跟数组一样
SELECT * FROM <表> LIMIT 1,3

// 条件查询
SELECT * FROM <表> WHERE name = "XXX";

// 多个条件联合查询
SELECT * FROM <表> WHERE name = 'XXX' AND age <= 20;
SELECT * FROM <表> WHERE name = 'XXX' OR age <= 22;

// 模糊查询
SELECT * FROM <表> WHERE name LIKE '%哈%';
```

:::info
在MySQL中，`LIKE`操作符用于模糊匹配字符串。而百分号`%`是用作通配符，表示任意字符（包括零个字符或多个字符）的占位符。

:::

+ "哈%"：匹配以"哈"开头的字符串，后面可以是任意字符。
+ "%哈"：匹配以"哈"结尾的字符串，前面可以是任意字符。
+ "%哈%"：匹配包含"哈"的任意位置的字符串，前后可以是任意字符。

#### 增删改
```sql
// 新增单条数据，字段和值需要对应
INSERT INTO user(<字段1>,<字段2>,<字段3>) VALUES(<值1>,<值2>,<值3>)
// 新增多条数据,逗号隔开即可
INSERT INTO user(<字段1>,<字段2>,<字段3>) VALUES(<值1>,<值2>,<值3>),(<值1>,<值2>,<值3>)

// 删除
DELETE FROM <字段> WHERE id=11; 
// 批量删除
DELETE FROM <字段> WHERE id IN (8,9,10);

// 更新
UPDATE <字段> SET name='XXX',age=30,hobby='XX' WHERE id=12;
```

#### 表达式
1. 算术表达式：可以执行基本的数学运算，例如加法、减法、乘法和除法。例如：`SELECT col1 + col2 AS sum FROM table_name;`
2. 字符串表达式：可以对字符串进行操作，例如连接、截取和替换。例如：`SELECT CONCAT(first_name, ' ', last_name) AS full_name FROM table_name;`
3. 逻辑表达式：用于执行条件判断，返回布尔值（TRUE或FALSE）。例如：`SELECT * FROM table_name WHERE age > 18 AND gender = 'Male';`
4. 条件表达式：用于根据条件返回不同的结果。例如：`SELECT CASE WHEN age < 18 THEN 'Minor' ELSE 'Adult' END AS age_group FROM table_name;`
5. 聚合函数表达式：用于计算数据集的聚合值，例如求和、平均值、最大值和最小值。例如：`SELECT AVG(salary) AS average_salary FROM table_name;`
6. 时间和日期表达式：用于处理时间和日期数据，例如提取年份、月份或计算日期差值。例如：`SELECT YEAR(date_column) AS year FROM table_name;`

#### 函数
1. 字符串函数
+ `CONCAT(str1, str2, ...)`：将多个字符串连接起来。
+ `SUBSTRING(str, start, length)`：从字符串中提取子字符串。
+ `UPPER(str)`：将字符串转换为大写。
+ `LOWER(str)`：将字符串转换为小写。
+ `LENGTH(str)`：返回字符串的长度。
2. 数值函数
+ `ABS(x)`：返回x的绝对值。
+ `ROUND(x,d)`：将x四舍五入为d位小数。
+ `CEILING(x)`：返回不小于x的最小整数。
+ `FLOOR(x)`：返回不大于x的最大整数。
+ `RAND()`：返回一个随机数。
3. 日期和时间函数
+ `NOW()`：返回当前日期和时间。
+ `CURDATE()`：返回当前日期。
+ `CURTIME()`：返回当前时间。
+ `DATE_FORMAT(date, format)`：将日期格式化为指定的格式。
+ `DATEDIFF(date1, date2)`：计算两个日期之间的天数差。
4. 条件函数
+ `IF(condition, value_if_true, value_if_false)`：根据条件返回不同的值。
+ `CASE WHEN condition1 THEN result1 WHEN condition2 THEN result2 ELSE result END`：根据条件返回不同的结果。
5. 聚合函数
+ `COUNT(expr)`：计算满足条件的行数。
+ `SUM(expr)`：计算表达式的总和。
+ `AVG(expr)`：计算表达式的平均值。
+ `MAX(expr)`：返回表达式的最大值。
+ `MIN(expr)`：返回表达式的最小值。

#### 子查询和连表
##### 子查询
```sql
SELECT * FROM `photo` WHERE `user_id` = (SELECT id FROM `user` WHERE name = '小满')
```

##### 连表
Mysql的连表分为`内连接`，`外连接`，`交叉连接`

1. 对于`内连接`的两个表，驱动表中的记录在被驱动表中找不到匹配的记录，该记录不会加入到最后的结果集。
2. 对于`外连接`的两个表，驱动表中的记录即使在被驱动表中没有匹配的记录，也仍然需要加入到结果集。
3. `交叉连接`是指在两张或多张表之间没有任何连接条件的连接。简单来说，交叉连接可以让你查询所有可能的组合。

```sql
SELECT * FROM `user`, `photo` WHERE `user`.`id` = `photo`.`user_id`
```

```sql
// 以第一个表作为驱动表 被驱动表如果没有值则补充null
SELECT * FROM `user` LEFT JOIN `table` ON `user`.`id` = `table`.`user_id`
```

```sql
// 以第二个表作为驱动表 被驱动表如果没有值则忽略
SELECT * FROM `user` RIGHT JOIN `table` ON `user`.`id` = `table`.`user_id`
```

#### mysql2
`pnpm install mysql2 express js-yaml`

```yaml
db:
  host: localhost #主机
  port: 3306 #端口
  user: root #账号
  password: "root" #密码 一定要字符串
  database: zhy # 库
```

```javascript
import mysql2 from "mysql2/promise"
import jsyaml from "js-yaml"
import express from "express"
import fs from "fs"

const yaml = fs.readFileSync("./db.config.yaml")
const config = jsyaml.load(yaml)
const sql = await mysql2.createConnection({
  ...config.db,
})
const app = express()
app.use(express.json())

// 查询所有
app.get("/", async (req, res) => {
  const [data] = await sql.query("select * from user")
  const [total] = await sql.query("select COUNT(*) as total from user")
  res.send({
    code: 200,
    msg: "success",
    data,
    total: total[0].total,
  })
})

// 查询单个
app.get("/user/:id", async (req, res) => {
  const [data] = await sql.query("select * from user where id = ?", [
    req.params.id,
  ])
  res.send({
    code: 200,
    msg: "success",
    data,
  })
})

// 添加
app.post("/user", async (req, res) => {
  const { name, age, address } = req.body
  await sql.query("insert into user (name, age, address) values (?, ?, ?)", [
    name,
    age,
    address,
  ])
  res.send({
    code: 200,
    msg: "success",
  })
})

// 修改
app.put("/user", async (req, res) => {
  const { id, name, age, address } = req.body
  await sql.query(
    "update user set name = ?, age = ?, address = ? where id = ?",
    [name, age, address, id]
  )
  res.send({
    code: 200,
    msg: "success",
  })
})

// 删除
app.delete("/user", async (req, res) => {
  const { id } = req.body
  await sql.query("delete from user where id = ?", [id])
  res.send({
    code: 200,
    msg: "success",
  })
})

app.listen(3000, () => {
  console.log("Server is running on port http://127.0.0.1:3000")
})
```

### knex
`pnpm install knex --save`

#### 定义表结构
```sql
db.schema.createTable('list', (table) => {
    table.increments('id') //id自增
    table.integer('age') //age 整数
    table.string('name') //name 字符串
    table.string('hobby') //hobby 字符串
    table.timestamps(true,true) //创建时间和更新时间
}).then(() => {
    console.log('创建成功')
})
// 必须使用.then
```

#### 实现增删改差
```javascript
import knex from "knex"
import jsyaml from "js-yaml"
import express from "express"
import fs from "fs"

const yaml = fs.readFileSync("./db.config.yaml")
const config = jsyaml.load(yaml)
const db = knex({
  client: "mysql2",
  connection: {
    ...config.db,
  },
})

db.schema
  .createTableIfNotExists("list", (table) => {
    table.increments("id") //id自增
    table.integer("age") //age 整数
    table.string("name") //name 字符串
    table.string("address") //address 字符串
    table.timestamps(true, true) //创建时间和更新时间
  })
  .then(() => {
    console.log("创建成功")
  })

const app = express()
app.use(express.json())

// 查询所有
app.get("/", async (req, res) => {
  const data = await db("list").select()
  const total = await db("list").count("* as total")
  // 写sql语句
  //   db.raw("select * from list").then((data) => {
  //     console.log(data)
  //   })
  res.send({
    code: 200,
    msg: "success",
    data,
    total: total[0].total,
    // sql: db("list").select().toSQL().sql, // 用于调试
  })
})

// 查询单个
app.get("/user/:id", async (req, res) => {
  const data = await db("list").select().where({ id: req.params.id })
  res.send({
    code: 200,
    msg: "success",
    data,
  })
})

// 添加
app.post("/user", async (req, res) => {
  const { name, age, address } = req.body
  await db("list").insert({ name, age, address })
  res.send({
    code: 200,
    msg: "success",
  })
})

// 修改
app.put("/user", async (req, res) => {
  const { id, name, age, address } = req.body
  await db("list").update({ name, age, address }).where({ id })
  res.send({
    code: 200,
    msg: "success",
  })
})

// 删除
app.delete("/user", async (req, res) => {
  const { id } = req.body
  await db("list").delete().where({ id })
  res.send({
    code: 200,
    msg: "success",
  })
})

app.listen(3000, () => {
  console.log("Server is running on port http://127.0.0.1:3000")
})
```

#### 事务
你可以使用事务来确保一组数据库操作的原子性，即要么全部成功提交，要么全部回滚。

例如A给B转钱，需要两条语句，如果A语句成功了，B语句因为一些场景失败了，那这钱就丢了，所以事务就是为了解决这个问题，要么都成功，要么都回滚，保证金钱不会丢失。

```javascript
//伪代码
db.transaction(async (trx) => {
  try {
    await trx("list").update({ money: -100 }).where({ id: 1 }) //A
    await trx("list").update({ money: +100 }).where({ id: 2 }) //B
    await trx.commit() //提交事务
  } catch (err) {
    await trx.rollback() //回滚事务
  }
})
```

### prisma
