# 三个已完成案例的拆解

## 1. Antigravity：抱臂盘腿

- 结构：梨形主体 + 两个椭圆大腿（`cx 94/162, cy 214`）+ 交叉手臂 + 中央 V 形裤缝。
- 手臂：两条 `stroke-width 30` 的曲线交叉，**下面那条先画、加上 `filter=url(#soft)`**，
  上面那条换浅一档的颜色，交叉感就出来了。
- 手：两端各一个 `r 15` 的圆，颜色比手臂深一档。
- 表情：保留微笑，眼睛略靠拢——「自信」。

## 2. ChatGPT：三叶结

- 主体不是画出来的，是**参数曲线**：
  `x = sin t + 2 sin 2t`，`y = cos t − 2 cos 2t`，`t ∈ [0, 2π]`。
  用 Catmull-Rom 转三次贝塞尔，`stroke-width 33`、圆头圆角。
- 交叉处的“上压下”：
  1. 先画完整路径（底层）；
  2. 在三个交叉点附近各取 `±0.42 rad` 的短段；
  3. 短段先画一条 `width 40`、深黄 `.3` 透明度的阴影；
  4. 再画 `width 33` 的渐变管子。
- 头放在结的顶部（`cy 64, r 37`），压住接缝。
- 生成脚本：`scripts/trefoil.py`。

## 3. Claude：回头开星芒

- 身体是背面视图：梨形 + 两侧短手臂，脚是两个扁椭圆。
- 头没有单独画，是身体轮廓的一部分；五官整体右移，制造“回头看”：
  眼睛 `(149,68)`、`(170,74)`，嘴在 `(165,90)` 往右弯。
- 星芒：8 根圆头射线（`rect` 旋转 45°）+ 中心圆，
  渐变 `#FF8A5C → #E0472B`，放在左臀 `(89,166)`。
- 要点：星芒只露出一部分被身体挡住的效果，比完整贴在中间更自然。

## 可复用片段

```svg
<!-- 星芒 -->
<g transform="translate(89 166)">
  <rect x="-3.4" y="-27" width="6.8" height="54" rx="3.4"/>
  <rect x="-3.4" y="-27" width="6.8" height="54" rx="3.4" transform="rotate(45)"/>
  <rect x="-3.4" y="-27" width="6.8" height="54" rx="3.4" transform="rotate(90)"/>
  <rect x="-3.4" y="-27" width="6.8" height="54" rx="3.4" transform="rotate(135)"/>
  <circle r="8"/>
</g>
```

```svg
<!-- 腮红 + 眼睛 + 微笑 -->
<ellipse cx="92" cy="102" rx="9" ry="5" fill="#E7922F" opacity=".3"/>
<ellipse cx="108" cy="88" rx="6.4" ry="7.8" fill="#241A08"/>
<circle cx="106" cy="85" r="2.1" fill="#fff"/>
<path d="M121 105c4 5 10 5 14 0" stroke="#33230A" stroke-width="3"
      stroke-linecap="round" fill="none"/>
```

## 新姿势灵感

- **抱膝坐**：Gemini（双子依偎）
- **倒立**：Grok
- **举牌子**：Perplexity（回答/引用）
- **戴耳机**：Copilot
- **披风**：Cursor
- **叠罗汉**：两个奶龙，用于 logo 有双元素的产品
