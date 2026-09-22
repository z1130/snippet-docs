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
