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
