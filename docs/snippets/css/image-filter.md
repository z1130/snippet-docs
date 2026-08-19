# 图片滤镜效果

`filter` 一行实现高斯模糊和灰度效果。

<DemoBox title="原图 vs blur(4px) vs grayscale(100%)">
  <div class="if-row">
    <div class="if-item">
      <div class="if-img"></div>
      <span>原图</span>
    </div>
    <div class="if-item">
      <div class="if-img if-blur"></div>
      <span>blur(4px)</span>
    </div>
    <div class="if-item">
      <div class="if-img if-gray"></div>
      <span>grayscale(100%)</span>
    </div>
  </div>
</DemoBox>

## 高斯模糊

```html
<div class="gray" style="filter: blur(10px)">
  <img src="..." />
</div>
```

## 灰度图像

```html
<div class="gray" style="filter: grayscale(100%)">
  <img src="..." />
</div>
```

<style scoped>
.if-row {
  display: flex;
  gap: 24px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
}

.if-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.if-img {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 35%, #67c23a 70%, #409eff 100%);
}

.if-blur {
  filter: blur(4px);
}

.if-gray {
  filter: grayscale(100%);
}
</style>
