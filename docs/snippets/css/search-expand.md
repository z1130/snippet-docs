---
outline: false
---

# 搜索框聚焦自动变长

```html
<div class="container">
  <!-- 搜索框 -->
  <div class="search">
    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
    <input class="search-input" type="text" placeholder="搜索" />
  </div>
  <!-- 按钮 -->
  <div class="btn btn-user">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
    </svg>
  </div>
  <div class="btn btn-plus">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  </div>
</div>
```

```css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 200px;
  padding: 15px;
  background-color: #2b2c2d;
}

/* 搜索框 */
.search {
  position: relative;
  width: 87px;
  height: 32px;
  transition: width 0.2s ease;
}

.search:focus-within {
  width: 170px;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 10px;
  width: 14px;
  height: 14px;
  color: #bebfbf;
  transform: translateY(-50%);
  pointer-events: none;
}

.search-input {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 0 12px 0 30px;
  font-size: 14px;
  color: #bebfbf;
  background-color: #3c3d3d;
  border: none;
  border-radius: 12px;
  outline: none;
}

.search-input:hover {
  background-color: #454647;
}

.search-input:focus {
  background-color: #27282a;
  border: 1px solid #0ca47f;
}

/* 聚焦搜索框时隐藏两个按钮 */
.container:focus-within .btn {
  display: none;
}

/* 按钮 */
.btn {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 36px;
  height: 32px;
  border-radius: 12px;
  cursor: pointer;
}

.btn svg {
  width: 16px;
  height: 16px;
}

.btn-user {
  background-color: #29473b;
  color: #27b273;
}

.btn-user:hover {
  background-color: #295b45;
}

.btn-user:active {
  background-color: #286f4f;
}

.btn-plus {
  background-color: #55412b;
  color: #d48027;
}

.btn-plus:hover {
  background-color: #75512a;
}

.btn-plus:active {
  background-color: #956129;
}
```

<DemoBox title="点击搜索框聚焦后变长，右侧按钮隐藏；点击空白处复原">
  <div class="se-stage">
    <div class="container">
      <div class="search">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input class="search-input" type="text" placeholder="搜索" />
      </div>
      <div class="btn btn-user">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
        </svg>
      </div>
      <div class="btn btn-plus">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
    </div>
  </div>
</DemoBox>

<style scoped>
.se-stage {
  display: flex;
  justify-content: center;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 200px;
  padding: 15px;
}

.search {
  position: relative;
  width: 87px;
  height: 32px;
  transition: width 0.2s ease;
}

.search:focus-within {
  width: 170px;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 10px;
  width: 14px;
  height: 14px;
  color: #666;
  transform: translateY(-50%);
  pointer-events: none;
}

.search-input {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 0 12px 0 30px;
  font-size: 14px;
  color: #333;
  background-color: #e0e0e0;
  border: none;
  border-radius: 12px;
  outline: none;
}

.search-input:hover {
  background-color: #d5d5d5;
}

.search-input:focus {
  background-color: #ffffff;
  border: 1px solid #0ca47f;
}

.container:focus-within .btn {
  display: none;
}

.btn {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 36px;
  height: 32px;
  border-radius: 12px;
  cursor: pointer;
}

.btn svg {
  width: 16px;
  height: 16px;
}

.btn-user {
  background-color: #e6f7f0;
  color: #27b273;
}

.btn-user:hover {
  background-color: #d4f3e6;
}

.btn-user:active {
  background-color: #c2efd8;
}

.btn-plus {
  background-color: #fff3e0;
  color: #d48027;
}

.btn-plus:hover {
  background-color: #ffe8c6;
}

.btn-plus:active {
  background-color: #ffdcab;
}
</style>

<style>
/* 深色主题适配 */
.demo-box.is-dark .se-stage .search-icon {
  color: #bebfbf;
}

.demo-box.is-dark .se-stage .search-input {
  color: #bebfbf;
  background-color: #3c3d3d;
}

.demo-box.is-dark .se-stage .search-input:hover {
  background-color: #454647;
}

.demo-box.is-dark .se-stage .search-input:focus {
  background-color: #27282a;
  border: 1px solid #0ca47f;
}

.demo-box.is-dark .se-stage .btn-user {
  background-color: #29473b;
  color: #27b273;
}

.demo-box.is-dark .se-stage .btn-user:hover {
  background-color: #295b45;
}

.demo-box.is-dark .se-stage .btn-user:active {
  background-color: #286f4f;
}

.demo-box.is-dark .se-stage .btn-plus {
  background-color: #55412b;
  color: #d48027;
}

.demo-box.is-dark .se-stage .btn-plus:hover {
  background-color: #75512a;
}

.demo-box.is-dark .se-stage .btn-plus:active {
  background-color: #956129;
}
</style>
