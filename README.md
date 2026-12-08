# 壁纸推荐 · uni-app + Vue 3

一个基于 **uni-app（Vue 3 + `<script setup>`）** 的壁纸推荐小程序，支持微信小程序与 H5 双端运行。
首页推荐、专题分类、大图预览、评分、搜索、本地收藏都有完整实现，并内置 **本地 Mock 数据源**，断网也能完整演示。

> 说明：项目最初跟着公开教程（咸虾米 / 黑马）练习搭建，之后进行了整体重构：抽离配置、统一请求层、修复多处线上 bug、补充加载/空态/本地收藏等能力。**「改造记录」一节列出了每一处改动的原因**，这也是我在面试中重点介绍的部分。

> **接口不可用？** 本项目默认调用公开教程接口，若出现无法访问，把 `config/index.js` 里的 `USE_MOCK` 改成 `true` 即可离线运行（数据与图片全部来自本地 `mock/` 与 `common/images`，不依赖任何网络）。

---

## 功能

| 模块 | 说明 |
| --- | --- |
| 首页 | 轮播图、竖向滚动公告、每日推荐（横滑卡片）、专题精选（3 列栅格 + 更多入口）、下拉刷新 |
| 分类 | 专题网格、加载态、空态、下拉刷新 |
| 分类列表 | 分页加载、触底加载更多、到底提示、空态 |
| 预览 | 全屏左右滑动、当前/前后各一张预加载、信息弹窗、评分弹窗、下载保存、点击图片切换沉浸模式 |
| 搜索 | 搜索历史（去重、最多 10 条、可清空）、热门词、触底加载、无结果空态 |
| 我的 | 下载记录、评分记录、清除本地缓存、关于项目 |
| 我的收藏 | 下载/评分两个列表，点击可直接回到预览页继续左滑 |

## 技术栈

- **框架**：uni-app（Vue 3）、`<script setup>`、组合式 API
- **样式**：SCSS、`rpx` 适配、Grid + Flex 布局、`backdrop-filter` 毛玻璃
- **组件**：`uni-ui`（icons / popup / rate / load-more / search-bar / dateformat），按需保留，未使用的组件库已移除
- **网络**：自封装 `request`（鉴权头、业务码分流、超时、统一提示）+ 本地 Mock 开关
- **存储**：`uni.setStorageSync` 封装（去重、置顶、数量上限）
- **工具**：HBuilderX、微信开发者工具、Postman

## 改造记录（重点）

| # | 问题 | 原因 | 处理 |
| --- | --- | --- | --- |
| 1 | `uni.showTost` 不存在 | 拼写错误（少一个 `a`），且只在「非 400 错误」分支触发，正常流程测不到 | 改为 `showToast`，并把错误提示统一收敛到 `request` 层 |
| 2 | 从首页点推荐图进入预览页白屏 | 跳转时没带 `id`，且列表没写入缓存，预览页 `findIndex` 返回 `-1` | 跳转前写入 `storgClassList` 并传 `id`；预览页对空列表与 `-1` 做兜底，展示「列表已过期」 |
| 3 | 搜索后返回，预览页列表丢失 | `onUnload` 里误调用 `uni.removeStorageSync` 清掉了缓存 | 删除该调用，缓存改为「进入时写、退出时保留」 |
| 4 | 分类列表「没有更多」判断不准 | 用 `pageSize > res.data.length` 判断，边界情况会提前停止加载 | 改为 `res.data.length < pageSize` |
| 5 | 导航栏顶部有黄色/红色边框 | 调试样式忘记删除 | 移除调试边框，抽出 `navbar` 组件统一样式 |
| 6 | `.loadingLayout` 的 padding 不生效 | CSS 单位写成 `30rox`（应为 `rpx`） | 修正单位并统一到 `common-style.css` |
| 7 | 接口不可用 / 断网时整页空白 | 没有兜底数据源 | 新增 `config` 开关 + `mock/` 本地数据，覆盖全部 7 个接口 |
| 8 | 评分后返回列表，分数没更新 | 只改了弹窗内的值 | 同步更新 `currentInfo` 与缓存列表 |
| 9 | 图片资源 4.1 MB，仓库体积大 | 原图直接放进项目 | 统一压缩到 1.2 MB，并按语义重命名（`Screenshot_xxx.jpg` → `wall-01.jpg`） |
| 10 | 页面命名 `uesr` 拼错 | 手误 | 目录改为 `pages/user/user`，同步更新 `pages.json` |

## 目录结构

```
壁纸项目/
├── api/                 # 接口定义（页面只调这里，不直接写 url）
├── common/
│   ├── images/          # 本地图片资源
│   └── style/           # 主题变量（全局样式统一放在 App.vue）
├── components/          # common-title / custom-nav-bar / theme-item
├── config/              # 全局配置：BASE_URL、access-key、分页、Mock 开关
├── mock/                # 本地 Mock 数据与请求分发
├── pages/
│   ├── index/           # 首页
│   ├── classify/        # 分类
│   ├── classlist/       # 分类列表
│   ├── preview/         # 预览 / 评分 / 下载
│   ├── search/          # 搜索
│   ├── user/            # 我的
│   └── my/              # 我的下载 / 我的评分
├── static/              # tabBar 图标
├── uni_modules/         # uni-ui 组件（按需引入）
├── utils/
│   ├── request.js       # 统一请求层
│   ├── storage.js       # 本地记录读写
│   ├── system.js        # 状态栏 / 导航栏高度
│   └── common.js        # 时间格式化
├── App.vue
├── main.js
├── manifest.json
├── pages.json
└── uni.scss
```

## 运行

### 方式一：HBuilderX（推荐）

1. HBuilderX → 文件 → 导入 → 从本地目录导入，选择本项目根目录
2. 运行到浏览器：菜单「运行 → 运行到浏览器 → Chrome」，即可看到 H5 版本
3. 运行到小程序：「运行 → 运行到小程序模拟器 → 微信开发者工具」
   - 需要先在 `manifest.json` 的 `mp-weixin.appid` 填入你自己的小程序 AppID
   - 微信开发者工具需开启「不校验合法域名」（本项目接口为 https，正式发布需配置 request 合法域名）

### 方式二：切换为本地 Mock（无网络也能演示）

打开 `config/index.js`：

```js
export const USE_MOCK = true
```

所有请求会走 `mock/` 下的本地数据，包含轮播、公告、6 个分类、12 张壁纸和搜索，图片全部来自 `common/images`。

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/homeBanner` | 首页轮播 |
| GET | `/randomWall` | 每日推荐 |
| GET | `/wallNewsList` | 公告列表 |
| GET | `/classify` | 专题分类 |
| GET | `/wallList` | 分类下的壁纸（分页） |
| GET | `/searchWall` | 关键词搜索（分页） |
| POST | `/setupScore` | 提交评分 |

接口来源于公开教程服务（`tea.qingnian8.com`），仅用于学习演示，**不属于本人开发**。真实项目应替换为自建后端（`config/index.js` 中修改 `BASE_URL` 即可）。

## 已知问题 / TODO

- [ ] 未自建后端，评分与下载记录只存在本地
- [ ] 未接入登录 / 用户体系
- [ ] 图片无压缩参数与懒加载占位，弱网下首屏偏慢
- [ ] 待补充：真机运行截图、H5 线上演示地址

## Roadmap

**2027 寒假：用 Node 重写这 7 个接口，替换教程服务**

计划把「依赖第三方接口」这个短板补掉，目标是一个能独立跑起来的最小后端：

| 项 | 方案 |
| --- | --- |
| 技术栈 | Node.js + Express + MySQL（与另一个后台项目复用同一套脚手架） |
| 数据表 | `wall`（壁纸）、`classify`（分类）、`score`（评分），含索引与分页字段 |
| 接口 | 7 个：轮播、今日推荐、公告、分类、分类下壁纸列表、搜索、提交评分 |
| 鉴权 | JWT；评分接口需要登录态，未登录只读 |
| 图片 | 先存服务器本地静态目录，后续换对象存储 |
| 部署 | 云服务器 + Nginx 反代 + PM2 守护，前端改 `BASE_URL` 即可切换 |
| 验收 | `USE_MOCK=false` 且 `BASE_URL` 指向自建服务时，6 个页面全流程可用 |

完成后本项目的描述会从「前端 + 教程接口」变成「前后端分离，接口自建」。

## 截图

运行后按下面的命名把截图放进 `docs/screenshots/`，README 即可直接引用：

```
docs/screenshots/01-home.png      首页
docs/screenshots/02-classify.png  分类
docs/screenshots/03-preview.png   预览
docs/screenshots/04-search.png    搜索
```

## 声明

- 本项目为个人学习作品，UI 与部分素材参考公开教程，仅用于学习交流，不用于商业用途。
- 壁纸图片版权归原作者所有，如有侵权请联系删除。
