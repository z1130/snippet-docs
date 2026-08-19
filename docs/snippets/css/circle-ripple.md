---
outline: false
---

# 圆环发散效果

```html
<div class="btn-box">
  <div class="start-btn">开启</div>
  <div class="start-btn-shadow">
    <span style="--i: 1"></span>
    <span style="--i: 2"></span>
    <span style="--i: 3"></span>
    <span style="--i: 4"></span>
    <span style="--i: 5"></span>
    <span style="--i: 6"></span>
    <span style="--i: 7"></span>
    <span style="--i: 8"></span>
    <span style="--i: 9"></span>
    <span style="--i: 10"></span>
  </div>
</div>
```

```css
.btn-box {
  position: relative;
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #fce38a, #f38181);
}

/* 中心按钮 */
.start-btn {
  position: absolute;
  top: 150px;
  left: 50%;
  z-index: 99;
  width: 100px;
  height: 100px;
  margin-top: -50px;
  margin-left: -50px;
  line-height: 100px;
  text-align: center;
  color: #ffffff;
  background-color: #409eff;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
}

.start-btn:hover {
  cursor: pointer;
  background-color: #66b1ff;
}

/* 圆环容器，与按钮同中心 */
.start-btn-shadow {
  position: absolute;
  top: 150px;
  left: 50%;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 100px;
  margin-top: -50px;
  margin-left: -50px;
}

.start-btn-shadow span {
  position: absolute;
  z-index: 1;
  box-sizing: border-box;
  background-color: #f5f5f5;
  border-radius: 50%;
  opacity: 0.8;
  animation: circle-ripple 2s linear infinite;
  animation-delay: calc(0.5s * var(--i));
}

@keyframes circle-ripple {
  0% {
    width: 50px;
    height: 50px;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    width: 200px;
    height: 200px;
    opacity: 0;
  }
}
```

<DemoBox title="圆环从按钮后方向外扩散并淡出">
  <div class="cr-stage">
    <div class="btn-box">
      <div class="start-btn">开启</div>
      <div class="start-btn-shadow">
        <span style="--i: 1"></span>
        <span style="--i: 2"></span>
        <span style="--i: 3"></span>
        <span style="--i: 4"></span>
        <span style="--i: 5"></span>
        <span style="--i: 6"></span>
        <span style="--i: 7"></span>
        <span style="--i: 8"></span>
        <span style="--i: 9"></span>
        <span style="--i: 10"></span>
      </div>
    </div>
  </div>
</DemoBox>

<style scoped>
.cr-stage {
  display: flex;
  justify-content: center;
}

.btn-box {
  position: relative;
  width: 300px;
  height: 300px;
  background-color: var(--vp-c-bg);
}

body.is-dark .cr-stage .btn-box {
  background-color: #1e1e1e !important;
}

.start-btn {
  position: absolute;
  top: 150px;
  left: 50%;
  z-index: 99;
  width: 100px;
  height: 100px;
  margin-top: -50px;
  margin-left: -50px;
  line-height: 100px;
  text-align: center;
  color: #ffffff;
  background-color: #409eff;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04);
}

.start-btn:hover {
  cursor: pointer;
  background-color: #66b1ff;
}

.start-btn-shadow {
  position: absolute;
  top: 150px;
  left: 50%;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 100px;
  margin-top: -50px;
  margin-left: -50px;
}

.start-btn-shadow span {
  position: absolute;
  z-index: 1;
  box-sizing: border-box;
  background-color: #f5f5f5;
  border-radius: 50%;
  opacity: 0.8;
  animation: circle-ripple 2s linear infinite;
  animation-delay: calc(0.5s * var(--i));
}

@keyframes circle-ripple {
  0% {
    width: 50px;
    height: 50px;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    width: 200px;
    height: 200px;
    opacity: 0;
  }
}
</style>
