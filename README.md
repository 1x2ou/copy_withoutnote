# Copy Without Comments

一键复制选中代码，自动去除注释部分。

## 功能特点

- 🚀 快速复制选中的代码
- 🧹 自动移除所有类型的注释
- 💻 支持多种编程语言
- ⌨️ 支持快捷键和右键菜单

## 支持的注释类型

| 语言 | 单行注释 | 多行注释 |
|------|----------|----------|
| JavaScript/TypeScript | `//` | `/* */` |
| Java/C#/C++ | `//` | `/* */` |
| Python | `#` | `""" """` |
| Ruby | `#` | `=begin =end` |
| SQL | `--` | `/* */` |
| HTML/XML | - | `<!-- -->` |
| Lua | `--` | `--[[ --]]` |
| Go | `//` | `/* */` |
| Rust | `//` | `/* */` |
| PHP | `//` `#` | `/* */` |

## 使用方法

### 方式一：快捷键
1. 在编辑器中选中想要复制的代码
2. 按下 `Ctrl+Shift+C` (Windows/Linux) 或 `Cmd+Shift+C` (Mac)
3. 代码已复制到剪贴板（不含注释）

### 方式二：右键菜单
1. 在编辑器中选中想要复制的代码
2. 右键点击选区
3. 选择「复制选中代码（去除注释）」
4. 代码已复制到剪贴板（不含注释）

## 安装方法

### 从 VSIX 文件安装
1. 打开 VSCode
2. 点击左侧扩展图标
3. 点击右上角「...」菜单
4. 选择「从 VSIX 安装...」
5. 选择 `copy-without-comments-1.0.0.vsix` 文件
6. 点击安装

### 从源码安装
```bash
# 进入插件目录
cd copy_withoutnote

# 安装依赖
npm install

# 编译
npm run compile

# 打包
vsce package

# 安装生成的 .vsix 文件
```

## 快捷键绑定

默认快捷键：`Ctrl+Shift+C`

如需修改，在 VSCode 中：
1. 打开快捷键设置 (`Ctrl+K Ctrl+S`)
2. 搜索 `copyWithoutComments.copy`
3. 修改为你喜欢的快捷键

## 注意事项

- 字符串内的注释符号不会被移除（例如 `"// not a comment"` 会保留）
- 空行会被保留以维持代码结构
- 某些特殊语言的注释可能无法完全识别

## 版本历史

### 1.0.0
- 初始版本
- 支持主流编程语言注释移除
- 快捷键和右键菜单支持

## 开发

```bash
# 安装依赖
npm install

# 编译
npm run compile

# 监听模式
npm run watch

# 打包
vsce package
```

## 许可证

MIT
