### 邮件服务
```yaml
user: <your-email@example.com>
pass: <your-smtp-auth-code>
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
