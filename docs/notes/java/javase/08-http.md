## 八、HTTP 服务
### 8.1 原生 HttpServer
```java
HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
server.createContext("/api1", exchange -> {
    // 获取请求
    String method = exchange.getRequestMethod();
    
    // 设置响应头
    String response = "Hello";
    exchange.getResponseHeaders().set("Content-Type", "text/plain");
    exchange.sendResponseHeaders(200, response.getBytes().length);
    
    // 写入响应
    OutputStream os = exchange.getResponseBody();
    os.write("Hello".getBytes());
    os.close();
});
server.start();
```

---
