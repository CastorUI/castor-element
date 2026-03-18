# Castor UI 文档与代码不一致清单

本文档用于记录当前仓库中“文档示例 / 类型定义 / 组件源码”之间的 API 不一致项。

## 当前状态

已完成 `CASTOR-UI-GUIDE.md` 与 `.copilot/instructions.md` 的主要示例修正（分页事件、旧 props 命名、旧事件命名、错误校验调用）。

## 不一致清单

| # | 不一致项 | 文档位置 | 源码/类型依据 | 影响 | 状态 |
|---|---|---|---|---|---|
| 1 | `CommonTable` 分页事件写成 `@page-change` | `CASTOR-UI-GUIDE.md`、`.copilot/instructions.md` | `packages/common-table/src/main.vue:408,413` | 分页监听可能不触发，列表翻页逻辑失效 | 已修复（文档已改为 `@page-index-change` + `@page-size-change`） |
| 2 | `CommonQuery` 典型页面示例使用旧 props：`:queryForm`、`:queryItems` | `.copilot/instructions.md` | `packages/common-query/src/main.vue:165,171` | 直接照抄示例会导致 props 无效 | 已修复（改为 `:model`、`:fields`） |
| 3 | `CommonQuery` 典型页面示例使用旧事件：`@query`、`@reset` | `.copilot/instructions.md` | `packages/common-query/src/main.vue:97` | 事件名与命令不一致时无响应 | 已修复（改为 `@handleFilter`、`@handleReset`） |
| 4 | `CommonForm` 编辑页示例使用旧 props：`:formData`、`:formItems`、`:colSpan` | `.copilot/instructions.md` | `packages/common-form/src/main.vue:88,92,98` | 表单数据与字段配置无法正确绑定 | 已修复（改为 `:model`、`:fields`、`:rowFieldsCount`） |
| 5 | `CommonDesc` 详情页示例使用旧 props：`:descData`、`:descItems`、`:colSpan` | `.copilot/instructions.md` | `packages/common-desc/src/main.vue:62,70,76` | 详情页渲染异常或不显示 | 已修复（改为 `:model`、`:fields`、`:rowFieldsCount`） |
| 6 | `CommonForm` 示例调用 `this.$refs.form.validate()`，但组件未透传同名方法 | `CASTOR-UI-GUIDE.md`、`.copilot/instructions.md` | `packages/common-form/src/main.vue` | 运行期可能报 `validate is not a function` | 已修复（文档改为 `this.$refs.form.$refs.form.validate(...)`） |
| 7 | `EditTable` 示例调用 `this.$refs.editTable.validate()`，但组件未实现该方法 | `CASTOR-UI-GUIDE.md` | `packages/edit-table/src/main.vue` | 运行期调用报错 | 已修复（文档改为 `update:validateStatus` 校验方案） |
| 8 | `types/index.d.ts` 声明 `CommonTable` 有 `page-change` 事件，但源码未触发 | `types/index.d.ts:79` | `packages/common-table/src/main.vue:408,413` | TS 用户会被类型误导 | 待修复 |
| 9 | `types/index.d.ts` 声明 `CommonForm` 有 `validate/resetFields/clearValidate`，源码未实现 | `types/index.d.ts:140-149` | `packages/common-form/src/main.vue` | TS 与运行行为不一致 | 待修复 |
| 10 | `types/index.d.ts` 声明 `EditTable`/`TreeEditTable` 有 `validate()`，源码未实现 | `types/index.d.ts:294,382` | `packages/edit-table/src/main.vue`、`packages/tree-edit-table/src/main.vue` | TS 用户按类型调用会失败 | 待修复 |

## 建议的修复顺序

1. 修 `types/index.d.ts` 的事件/方法声明，使其与运行时一致。
2. 决定是补组件透传方法（`validate/resetFields`）还是收敛类型声明。
3. 修完类型后，补一轮 TS 用户示例验证。

## 推荐统一原则

- 对外 API 以 `packages/*/src/main.vue` 真实行为为准。
- `types/index.d.ts` 必须与运行时实现严格一致。
- 文档示例只保留一种写法，避免新旧并存。
