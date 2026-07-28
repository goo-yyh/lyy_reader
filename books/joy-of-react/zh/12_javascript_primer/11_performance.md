# 推理 JavaScript 性能

不存在在所有情况下都最快的语法。JavaScript 引擎优化代码的方式不同，微基准测试测量的行为也可能与真实界面无关。

先选择最清晰且正确的实现。只有在代表性设备上测量了代表性负载之后，才进行优化。

## 成本如何随输入增长

大 O 表示法描述工作量如何增长。单次遍历通常是 `O(n)`：

```js
const activeUsers = users.filter((user) => user.active);
```

在一次遍历中嵌套完整搜索，可能变成 `O(n × m)`：

```js
const rows = users.map((user) => {
  const userOrders = orders.filter(
    (order) => order.userId === user.id
  );

  return { user, userOrders };
});
```

对于小列表，这完全可能已经足够。对于大列表或频繁重复的操作，可以先用 `Map` 为订单建立一次索引。

## 分配与遍历次数

串联 `filter` 和 `map` 会创建一个中间数组：

```js
const labels = users
  .filter((user) => user.active)
  .map((user) => user.name);
```

通常，这种内存分配是换取可读性的良好取舍。只有性能分析证明这条路径很热时，才用单次循环避免它：

```js
const labels = [];

for (const user of users) {
  if (user.active) {
    labels.push(user.name);
  }
}
```

不要为了节省人类无法感知的几分之一毫秒而牺牲清晰度。

## 前端瓶颈

用户界面中更大的成本通常来自：

- 网络延迟和过大的响应；
- 解析并执行很大的 JavaScript bundle；
- 渲染过多 DOM 节点；
- 重复进行布局、样式计算或绘制；
- 每次渲染都重复执行昂贵工作；
- 图片、字体和其他静态资源。

对于长列表，分页或虚拟化通常比选择 `for` 还是 `map` 更重要。对于重复计算，应先问它为什么会再次运行，以及是否可以为数据建索引或复用结果。

## 测量真实操作

Performance API 可以测量同步操作：

```js
const start = performance.now();
const result = transformLargeDataset(data);
const duration = performance.now() - start;

console.log({ duration, resultSize: result.length });
```

预热、垃圾回收、浏览器扩展、开发工具和后台任务都可能扭曲单次测量。应收集多个样本、测试生产构建，并在得出结论前查看浏览器性能分析器。

## 练习

下面的代码会为每个用户扫描全部订单。重写它，让订单在一次遍历中完成分组，每个用户都能直接查找。

```js
const rows = users.map((user) => ({
  user,
  orders: orders.filter((order) => order.userId === user.id),
}));
```

## 解答

```js
const ordersByUserId = new Map();

for (const order of orders) {
  const userOrders = ordersByUserId.get(order.userId) ?? [];
  userOrders.push(order);
  ordersByUserId.set(order.userId, userOrders);
}

const rows = users.map((user) => ({
  user,
  orders: ordersByUserId.get(user.id) ?? [],
}));
```

构建 map 是 `O(m)`，创建行是 `O(n)`，不再为 `n` 个用户分别扫描 `m` 个订单。只有数据量或执行频率让原实现的成本可以测量时，这项优化才值得。
