---
outline: false
---

# 导航栏毛玻璃虚化效果

通过径向渐变背景 + `backdrop-filter` 实现毛玻璃虚化，常用于吸顶导航栏。

```css
.nav {
  /* 设置背景径向渐变色，中间透明，周边为白色 */
  background-image: radial-gradient(transparent 1px, #fff 1px);
  /* 设置背景尺寸 */
  background-size: 4px 4px;
  /* 设置背景滤镜的饱和度和模糊程度 */
  backdrop-filter: saturate(50%) blur(4px);
}
```

<DemoBox title="默认不虚化，向下滚动后文字经过导航栏才被虚化">
  <div class="nf-stage">
    <div class="nf-nav">吸顶导航栏</div>
    <div class="nf-scroll">
      <p v-for="i in 12" :key="i">
        {{ i }}. 滚动本区域观察效果：当这行文字移动到顶部导航栏下方时，会被 backdrop-filter 柔化成模糊的色块，同时径向渐变的网点纹理覆盖其上，形成毛玻璃虚化效果。
      </p>
    </div>
  </div>
</DemoBox>

<style scoped>
.nf-stage {
  position: relative;
  border-radius: 6px;
  overflow: hidden;
}

.nf-scroll {
  height: 220px;
  overflow-y: auto;
  /* 顶部留出导航栏高度：初始时导航栏背后是空白，滚动后文字才进入虚化区 */
  padding: 48px 16px 0;
  background: var(--vp-c-bg);
  font-size: 14px;
  line-height: 1.8;
  /* 隐藏滚动条，否则会透过导航栏的网点纹理露出来 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE / 旧 Edge */
}

.nf-scroll::-webkit-scrollbar {
  display: none; /* Chrome / Safari / 新 Edge */
}

.nf-nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  height: 48px;
  font-size: 14px;
  font-weight: 600;
  /* 与代码块一致的写法，白色换成站点背景变量以兼容暗色主题 */
  background-image: radial-gradient(transparent 1px, var(--vp-c-bg) 1px);
  background-size: 4px 4px;
  backdrop-filter: saturate(50%) blur(4px);
  border-bottom: 1px solid var(--vp-c-divider);
}
</style>
