# WebSocket 长连接

## 建立连接

```javascript
let ws = new WebSocket(`ws://192.168.19.222:8848/messaging/${token}`)
```

## 事件

```javascript
// 连接建立时触发
ws.onopen = function () {
  //执行一些方法(一般通过ws.send方法订阅数据)
  /* 例如
  ws.send(JSON.stringify({
    "type": type,
    "topic": topic,
    "id": id
  }));
  */
};
// 客户端接收服务端数据时触发
ws.onmessage = function (e) {
 //执行一些方法(业务逻辑处理)
}
// 连接关闭时触发
ws.onclose = function () {
  //执行一些方法(重新创建长连接，注意不在onerror中重连，error后必定触发close，会重复连接)
};
// 通信发生错误时触发
ws.onerror = function () {
  //执行一些方法(一般只记录日志)
};
```

## 方法

```javascript
// 使用连接发送数据（需先判断连接状态，否则未连接时调用会抛异常）
if (ws.readyState === WebSocket.OPEN) {
  ws.send()
}
// 关闭连接
ws.close()
```
