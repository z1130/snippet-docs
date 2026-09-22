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
