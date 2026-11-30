# DILI·FoF 母基金投资管理平台

本项目是 DILI·FoF 交互原型。当前 `main` 已按维护者授权发布深圳原始 Excel 数据快照：34 支子基金、38 笔直投申请，截至 **2026-07-10**。深圳名称、管理人、行业、注册地、规模与申请出资来自工作簿，不再属于脱敏虚构样本。上海、北京及表外运营指标仍为演示。本平台不代表相关机构的官方系统。

原表未标金额单位，页面暂沿用亿元并注明待确认；申请和融资规模不等于实际投资或实缴。原始 Excel 不进入仓库。源码中的数据快照会随静态网站发布；“内部数据版”是来源标识，不代表有访问控制。替换前脱敏版保留于 `before-workbook-data-2026-11-30` 标签。

## 打开演示

当前 demo 的协作开发、备份恢复和后续 API 接入方向，见 [协作与升级说明](docs/COLLABORATION.md)。

直接打开 `demo/index.html`。分层工作台入口为 `demo/index.html?workspace=workflow`，可切换国家、区域、子基金及项目的模拟账号。

主要功能包括全国投资覆盖地图、企业与资金穿透、批量申报评估、绩效监测评价、风险监测、AI尽调和相似项目推荐。AI功能为本地规则与交互演示，未连接真实模型或外部企业数据库；账号不具备服务端认证能力。

## Cloudflare Pages 部署

这是无构建步骤的静态 HTML 网站，不需要选择前端框架或安装运行依赖。连接 GitHub 仓库时使用：

| 设置 | 值 |
| --- | --- |
| 生产分支 | `main` |
| 框架预设 | `None` |
| 根目录（Root directory） | 留空，使用仓库根目录 |
| 构建命令（Build command） | 留空；界面要求必填时用 `exit 0` |
| 构建输出目录（Build output directory） | `demo` |

按以上设置部署后，站点 `/` 即为演示首页，`/?workspace=workflow` 可进入模拟登录。

仓库根目录另提供 `index.html` 兼容入口。如果现有项目发布的是整个仓库，访问 `/` 会跳转到 `/demo/index.html`，并保留 `workspace` 查询参数和材料页锚点。静态页面无需 Worker、服务端框架或 SPA 通配回退规则。

修改设置后，在 Cloudflare Pages 的部署列表中重新部署最新 `main` 提交。构建成功只表示文件发布完成，仍需打开网站确认首页、样式和脚本加载。

参考：[Cloudflare 静态 HTML 部署](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)。

## 数据与本机记录

- `demo/source-data.js` 为获准发布的深圳工作簿快照，保留来源工作表、行号和合计控制数；`demo/IMPORT-REPORT.json` 记录导入摘要。旧版虚构生成器 `demo/generate-synthetic-data.cjs` 仅供恢复演示样本，不应覆盖当前数据。
- `demo/scenario-data.js` 仅在区域母基金名称及管理团队使用公开身份，业务数值与下层对象均为虚构运营情景。
- 当前版本使用 `diki-internal-20260710-*` 浏览器存储，与旧脱敏样本的任务和附件隔离。用户上传和填写的数据仅保存在各自浏览器；仓库中的深圳快照是已发布的静态数据。
- 全国地图的公开地理数据及第三方代码许可证保留在演示目录中。

区域母基金的公开名称为“粤港澳大湾区创业投资引导基金”“长三角创业投资引导基金”“京津冀创业投资引导基金”，依据[国家发展改革委公布的基金启动信息](https://www.ndrc.gov.cn/xwdt/xwfb/202512/t20251226_1402664.html)。管理团队展示为深创投集团、国投创合、中金资本，依据[北京市政府公开信息](https://kw.beijing.gov.cn/xwdt/mtbd/202512/t20251226_4365852.html)。本页面使用管理团队的通用名称，不替代管理人登记或协议核验。

品牌图标位于 `demo/dili-mark.svg`，为蓝绿渐变的几何 D 与分层网络节点组合；`demo/brand.css` 统一侧栏、分层登录、企业工作台和填报入口的标识。浏览器页签使用同一 SVG 图标。

## 维护和发布当前数据版

在项目根目录运行：

```sh
node scripts/check-workbook-data.cjs
python3 demo/source-workbook.test.py
```

通过分支和 PR 更新本仓库，合并 `main` 后由 Cloudflare Pages 发布 `demo/`。旧的 `check-public-data.cjs` 和 `package_public_demo.py` 专用于虚构脱敏版，会拒绝当前工作簿数据；不要绕过检查将其标为脱敏版。原始工作簿、照片、私有材料、用户附件和密钥不进入仓库。

根目录的 `.gitignore` 使用允许列表，供本地 Git 提交使用。不要使用旧的 public-demo 发布包覆盖当前工作簿数据版。

## 校验

```sh
node scripts/check-workbook-data.cjs
python3 demo/source-workbook.test.py
```

各功能测试可分别运行 `node demo/功能名称.test.js`。源码更改后应重新校验，通过 Git 提交发布。
