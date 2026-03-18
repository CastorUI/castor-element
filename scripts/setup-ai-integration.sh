#!/bin/bash

# Castor UI AI 集成快速设置脚本
# 在新项目中运行此脚本，自动配置 AI 助手支持

set -e

echo "🤖 Castor UI AI 集成设置"
echo "========================"
echo ""

# 检查是否在项目根目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误：请在项目根目录运行此脚本"
    exit 1
fi

# 检查是否安装了 @polarwin/castor-ui
if ! grep -q "@polarwin/castor-ui" package.json; then
    echo "⚠️  警告：package.json 中未找到 @polarwin/castor-ui"
    read -p "是否现在安装？(y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        npm install @polarwin/castor-ui
    else
        echo "❌ 已取消"
        exit 1
    fi
fi

echo "📁 创建目录结构..."

# 创建 .copilot 目录
mkdir -p .copilot

# 创建 docs 目录
mkdir -p docs

# 创建 .vscode 目录
mkdir -p .vscode

echo "📄 复制配置文件..."

# 复制 Copilot 指令文件
if [ -f "node_modules/@polarwin/castor-ui/.copilot/instructions.md" ]; then
    cp node_modules/@polarwin/castor-ui/.copilot/instructions.md .copilot/
    echo "✅ 已复制 Copilot 指令文件"
else
    echo "⚠️  未找到 Copilot 指令文件，跳过"
fi

# 复制完整文档
if [ -f "node_modules/@polarwin/castor-ui/CASTOR-UI-GUIDE.md" ]; then
    cp node_modules/@polarwin/castor-ui/CASTOR-UI-GUIDE.md docs/castor-ui-guide.md
    echo "✅ 已复制完整文档"
else
    echo "⚠️  未找到文档，跳过"
fi

# 创建或更新 .vscode/settings.json
SETTINGS_FILE=".vscode/settings.json"

if [ ! -f "$SETTINGS_FILE" ]; then
    cat > "$SETTINGS_FILE" << 'EOF'
{
  "github.copilot.advanced": {
    "contextFiles": [
      "docs/castor-ui-guide.md"
    ]
  }
}
EOF
    echo "✅ 已创建 VS Code 设置文件"
else
    echo "ℹ️  VS Code 设置文件已存在，请手动添加以下内容："
    echo ""
    echo '  "github.copilot.advanced": {'
    echo '    "contextFiles": ['
    echo '      "docs/castor-ui-guide.md",'
    echo '      ".copilot/instructions.md"'
    echo '    ]'
    echo '  }'
    echo ""
fi

# 创建 .github/copilot-instructions.md（如果有 .github 目录）
if [ -d ".github" ]; then
    if [ -f ".copilot/instructions.md" ]; then
        cp .copilot/instructions.md .github/copilot-instructions.md
        echo "✅ 已创建 GitHub Copilot 指令文件"
    fi
fi

echo ""
echo "✨ 设置完成！"
echo ""
echo "📝 已创建的文件："
echo "  - .copilot/instructions.md        (Copilot 指令)"
echo "  - docs/castor-ui-guide.md         (完整文档)"
echo "  - .vscode/settings.json           (VS Code 设置)"
[ -f ".github/copilot-instructions.md" ] && echo "  - .github/copilot-instructions.md (GitHub Copilot)"
echo ""
echo "🎯 下一步："
echo "  1. 重启 VS Code 或重新加载窗口"
echo "  2. 测试 Copilot 是否能识别 Castor UI 组件"
echo "  3. 查看 docs/castor-ui-guide.md 了解详细用法"
echo ""
echo "💡 测试方法："
echo "  在 .vue 文件中输入注释："
echo "  // 创建一个使用 ca-common-table 的列表页"
echo "  看 Copilot 是否能生成正确的代码"
echo ""
