<script setup>
const tree = [
  {
    id: 1,
    name: '前端',
    children: [
      { id: 11, name: 'Vue', parentId: 1 },
      { id: 12, name: 'React', parentId: 1, children: [{ id: 121, name: 'Hooks', parentId: 12 }] },
    ],
  },
  { id: 2, name: '后端', parentId: 0 },
]

function treeToArr(tree) {
  const res = []
  const run = (arr = []) => {
    arr.forEach((item) => {
      const newItem = { ...item }
      if (item?.children?.length) {
        run(item?.children)
      }
      Reflect.deleteProperty(newItem, 'children')
      res.push(newItem)
    })
  }
  run(tree)
  return res
}

function arrayToJson(data, id, parentId, children) {
  let config = {
    id: id || 'id',
    parentId: parentId || 'parentId',
    childrenList: children || 'children',
  }

  var childrenListMap = {}
  var nodeIds = {}
  var tree = []

  for (let d of data) {
    let parentId = d[config.parentId]
    if (childrenListMap[parentId] == null) {
      childrenListMap[parentId] = []
    }
    nodeIds[d[config.id]] = d
    childrenListMap[parentId].push(d)
  }

  for (let d of data) {
    let parentId = d[config.parentId]
    if (nodeIds[parentId] == null) {
      tree.push(d)
    }
  }

  for (let t of tree) {
    adaptToChildrenList(t)
  }

  function adaptToChildrenList(o) {
    if (childrenListMap[o[config.id]] != null) {
      o[config.childrenList] = childrenListMap[o[config.id]]
    }
    if (o[config.childrenList]) {
      for (let c of o[config.childrenList]) {
        adaptToChildrenList(c)
      }
    }
  }
  return tree
}

const flat = treeToArr(tree)
// 转回树需要 parentId 字段，这里补上便于演示互转
const flatWithPid = flat.map((n) => ({ parentId: 0, ...n }))
const backToTree = arrayToJson(JSON.parse(JSON.stringify(flatWithPid)))

const treeJson = JSON.stringify(tree, null, 2)
const flatJson = JSON.stringify(flat, null, 2)
const backJson = JSON.stringify(backToTree, null, 2)
</script>

# 树形结构与一维数组互转

## 树形结构转一维数组

```javascript
/**
 * 树形结构转换成一维数组
 * @param {*} tree  数据源
*/
export function treeToArr(tree) {
  const res = []
  const run = (arr = []) => {
    arr.forEach((item) => {
      const newItem = { ...item }
      if (item?.children?.length) {
        run(item?.children)
      }
      Reflect.deleteProperty(newItem, 'children')
      res.push(newItem)
    })
  }
  run(tree)
  return res
}
```

<DemoBox title="树 → 一维数组（实时计算）">
  <div class="ta-cols">
    <div class="ta-col">
      <div class="ta-label">源树形数据</div>
      <pre class="ta-pre">{{ treeJson }}</pre>
    </div>
    <div class="ta-col">
      <div class="ta-label">转换结果</div>
      <pre class="ta-pre">{{ flatJson }}</pre>
    </div>
  </div>
</DemoBox>

## 一维数组转树形结构

```javascript
/**
 * 构造树型结构数据
 * @param {*} data 数据源
 * @param {*} id id字段 默认 'id'
 * @param {*} parentId 父节点字段 默认 'parentId'
 * @param {*} children 孩子节点字段 默认 'children'
*/
export function arrayToJson(data, id, parentId, children) {
  let config = {
    id: id || 'id',
    parentId: parentId || 'parentId',
    childrenList: children || 'children'
  };

  var childrenListMap = {};
  var nodeIds = {};
  var tree = [];

  for (let d of data) {
    let parentId = d[config.parentId];
    if (childrenListMap[parentId] == null) {
      childrenListMap[parentId] = [];
    }
    nodeIds[d[config.id]] = d;
    childrenListMap[parentId].push(d);
  }

  for (let d of data) {
    let parentId = d[config.parentId];
    if (nodeIds[parentId] == null) {
      tree.push(d);
    }
  }

  for (let t of tree) {
    adaptToChildrenList(t);
  }

  function adaptToChildrenList(o) {
    if (childrenListMap[o[config.id]] != null) {
      o[config.childrenList] = childrenListMap[o[config.id]];
    }
    if (o[config.childrenList]) {
      for (let c of o[config.childrenList]) {
        adaptToChildrenList(c);
      }
    }
  }
  return tree;
}
```

<DemoBox title="上方打平后的数组 → 转回树（要求节点带 parentId 字段）">
  <div class="ta-cols">
    <div class="ta-col">
      <div class="ta-label">一维数组（含 parentId）</div>
      <pre class="ta-pre">{{ flatJson }}</pre>
    </div>
    <div class="ta-col">
      <div class="ta-label">还原结果</div>
      <pre class="ta-pre">{{ backJson }}</pre>
    </div>
  </div>
</DemoBox>

::: tip
`treeToArr` 不保留层级关系，`arrayToJson` 依赖 `parentId` 重建层级。需要互转的场景，节点数据必须带 `parentId` 字段（上方演示为此补了默认值 `0`）。另外 `adaptToChildrenList` 里的判断用 `!= null` 而非 `!== null`，可同时排除 `null` 和 `undefined`，避免给叶子节点挂上空 `children`。
:::

<style scoped>
.ta-cols {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
}

.ta-col {
  flex: 1;
  min-width: 0;
}

.ta-label {
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin-bottom: 6px;
}

.ta-pre {
  margin: 0;
  padding: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.6;
  max-height: 320px;
  overflow: auto;
}
</style>
