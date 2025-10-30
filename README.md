# @polarwin/castor-ui

基于 Element UI 二次封装的企业级 Vue 组件库。

## 🤖 AI 代码助手支持

本组件库已为 AI 助手（GitHub Copilot、Claude 等）做了优化：

- ✅ **TypeScript 类型定义** - `types/index.d.ts`
- ✅ **Copilot 指令文件** - `.copilot/instructions.md`
- ✅ **完整使用指南** - `CASTOR-UI-GUIDE.md`

### 在新项目中使用

```bash
# 1. 安装组件库
npm install @polarwin/castor-ui

# 2. 复制文档到项目（让 AI 理解组件用法）
mkdir -p .copilot docs
cp node_modules/@polarwin/castor-ui/.copilot/instructions.md .copilot/
cp node_modules/@polarwin/castor-ui/CASTOR-UI-GUIDE.md docs/

# 3. 重启 VS Code，AI 即可理解 Castor UI
```

---

## 一. 组件库发布

### 注册 npm 私库用户

```shell
npm adduser --registry http://verdaccio.polarwin.cn
npm profile set password --registry http://verdaccio.polarwin.cn
```

### 发布到 npm 私库

每次更新后在 `package.json` 文件中手动更新版本号

```shell
{
  "name": "@polarwin/castor-ui",
  "version": "1.0.5",
}
```

然后打包到根目录 lib 文件夹

```shell
npm run build:packages
```

最后发布到 npm 私库

```shell
npm run verdaccio
```

## 二. 组件库文档

### 文档地址

参考 [Castor 官方网站](http://castor.polarwin.cn/).

### 本地运行

```shell
npm run dev
```

### 打包发布版本

打包示例站点到根目录 dist 文件夹

```shell
npm run build:examples
```

## 三. 版本说明

- node 版本 >= 10.19.0
- npm 版本 >= 6.13.4
- element-ui 版本 >=2.15.3

test
