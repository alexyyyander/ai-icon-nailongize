# AI Icon Nailonglize 奶龙化

> 把 ChatGPT、Claude、Antigravity 的图标换成奶龙。喝口水回来，看见一窝团子。

![预览](docs/banner.jpg)

这是一个 Chrome / Edge 浏览器扩展，外加一个 **Claude Code Skill**：
扩展负责把网站图标奶龙化，Skill 负责帮你把**任何**产品奶龙化。

> 非官方粉丝二创。奶龙角色版权归原作者，本项目与 Anthropic、OpenAI、Google 均无关联。

## 三个奶龙

<table>
  <tr>
    <td align="center"><img src="icons/nailong-antigravity.svg" width="150" alt="奶龙版 Antigravity"><br><b>Antigravity</b><br><sub>抱臂盘腿，稳如泰山</sub></td>
    <td align="center"><img src="icons/nailong-chatgpt.svg" width="150" alt="奶龙版 ChatGPT"><br><b>ChatGPT</b><br><sub>把自己拧成三叶结</sub></td>
    <td align="center"><img src="icons/nailong-claude.svg" width="150" alt="奶龙版 Claude"><br><b>Claude</b><br><sub>转身，屁股上开花</sub></td>
  </tr>
</table>

## 安装扩展

1. 克隆或下载本仓库。
2. 打开 Chrome / Edge / Arc，地址栏输入 `chrome://extensions`。
3. 打开右上角「开发者模式」。
4. 点「加载已解压的扩展程序」，选择本仓库的 `extension/` 文件夹。
5. 打开下面任意一个网站，标签页和页面里的 Logo 就会变成奶龙。

| 网站 | 替换的图标 |
| --- | --- |
| `chatgpt.com` / `chat.openai.com` | 三叶结奶龙 |
| `claude.ai`（含 Claude Code 网页版） | 星芒奶龙 |
| `antigravity.google` / `antigravity.google.com` | 抱臂奶龙 |

点扩展图标可以分别开关「标签页图标」和「页面内 Logo」。

## 用 Skill 奶龙化其他产品

仓库自带一个 Claude Code Skill：`.claude/skills/nailongize/`。
它包含视觉规范、基础模板、三叶结路径生成脚本，以及三个案例的拆解。

装到全局：

```bash
cp -r .claude/skills/nailongize ~/.claude/skills/
```

然后在 Claude Code 里直接说：

```text
用 nailongize 做一个 Gemini 风格的奶龙图标
用 nailongize 给 Cursor 做一个图标，要能当 128px 扩展图标用
```

Skill 会把产品特征翻译成一个奶龙姿势（例如 Gemini → 双胞胎依偎、Grok → 倒挂坏笑），
按统一的配色和光影规则输出 256×256 SVG，并检查 32px 下的辨识度。

### 手动流程

1. 在 `icons/` 下新建 `nailong-<product>.svg`，从
   `.claude/skills/nailongize/assets/template.svg` 开始改。
2. 在 `extension/manifest.json` 的 `matches` 里加上网站域名。
3. 在 `extension/content.js` 的 `SITE` 判断和 `ICON_FILE` 映射里注册新产品。
4. 跑 `qlmanage -t -s 512 -o /tmp/render icons/nailong-<product>.svg` 看一眼效果。

## 项目结构

```text
icons/                      三个奶龙 SVG（源文件）
extension/                  可直接加载的浏览器扩展
  manifest.json             MV3 配置，注册站点与资源
  content.js                favicon + 页面内 Logo 替换
  popup.html/css/js         开关面板
  icons/                    扩展内图标与 PNG 工具栏图标
.claude/skills/nailongize/  Claude Code Skill
  SKILL.md                  视觉规范与工作流
  assets/template.svg       带注释的基础奶龙
  references/recipes.md     三个案例拆解
  scripts/trefoil.py        三叶结路径生成器
preview.html                本地预览页
docs/banner.jpg             README 封面
```

## 本地预览图标

```bash
python3 -m http.server 4174
```

打开 <http://localhost:4174/preview.html>。

## 已知限制

- 扩展改的是网页图标；桌面 App 和 Claude Code CLI 的图标不在浏览器能力范围内。
- 网站前端改版可能让页面内 Logo 的选择器暂时失效，标签页 favicon 不受影响；
  欢迎提 PR 补选择器。
- 示意图标是手写 SVG 对 3D 渲染风格的近似，不是逐像素复刻。

## License

MIT。奶龙角色版权属于原作者；本项目图标为粉丝二创，请勿商用或暗示官方授权。
