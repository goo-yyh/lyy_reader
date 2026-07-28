# 使用 `@supports` 进行特性查询

当浏览器接受某条 CSS 声明或选择器语法时，`@supports` 会有条件地应用整组规则：

```css
.gallery {
  display: flex;
  flex-wrap: wrap;
}

@supports (display: grid) {
  .gallery {
    display: grid;
    grid-template-columns:
      repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  }
}
```

回退方案必须能够独立工作。特性查询随后增强整组相关规则，其中也包括两种实现共享的属性。

如果只涉及单个值，CSS 自身的错误处理通常已经足够：

```css
.badge {
  background: hsl(15deg 90% 45%);
  background: oklch(65% 0.22 35);
}
```

较旧浏览器会忽略无法解析的值，并保留前一个声明。当支持情况会改变多个声明，或回退需要显式清理时，再使用 `@supports`：

```css
.card-shell {
  /* Usable fallback layout */
}

@supports (container-type: inline-size) {
  .card-shell {
    container-type: inline-size;
  }

  @container (inline-size >= 30rem) {
    .card {
      grid-template-columns: 10rem minmax(0, 1fr);
    }
  }
}
```

## 条件

可以用 `and`、`or` 和 `not` 组合声明测试：

```css
@supports (text-wrap: balance) and (font-size: 1cqi) {
  .card-title {
    text-wrap: balance;
  }
}

@supports not (aspect-ratio: 1) {
  .thumbnail::before {
    content: "";
    display: block;
    padding-block-start: 100%;
  }
}
```

使用 `selector()` 测试选择器语法：

```css
@supports selector(.field:has(input:invalid)) {
  .field:has(input:invalid) {
    border-color: red;
  }
}
```

## 特性查询能证明什么

结果为真，只代表浏览器能够识别被测试的语法，并声称支持它。这并不能证明：

- 实现没有缺陷；
- 所有关联子特性都已支持；
- 该特性适合当前输入方式或用户；
- 最终设计符合无障碍要求。

应测试增强规则真正依赖的精确属性/值或选择器组合。不要用 `@supports (display: grid)` 这种关联松散的代理来推断容器查询支持情况。

JavaScript 可以通过 `CSS.supports()` 执行同类声明测试，但表现层回退通常更适合留在 CSS。完整语法见 [MDN 特性查询指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Conditional_rules/Using_feature_queries)。
