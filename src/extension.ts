import * as vscode from 'vscode';

/**
 * 移除代码中的注释
 * 支持多种编程语言的注释格式
 */
function removeComments(code: string, languageId: string): string {
    const lines = code.split('\n');
    const result: string[] = [];
    let inMultilineComment = false;
    let inMultilineCommentType: 'block' | 'doc' | '' = '';

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        let processedLine = '';
        let j = 0;

        while (j < line.length) {
            // 处理多行注释结束
            if (inMultilineComment) {
                if (inMultilineCommentType === 'block' && line.substring(j, j + 2) === '*/') {
                    inMultilineComment = false;
                    inMultilineCommentType = '';
                    j += 2;
                    continue;
                } else if (inMultilineCommentType === 'doc' && line.substring(j, j + 2) === '>') {
                    // XML 文档注释结束
                    const nextChar = line[j + 1];
                    if (nextChar === undefined || nextChar === ' ' || nextChar === '\t') {
                        inMultilineComment = false;
                        inMultilineCommentType = '';
                        j += 2;
                        continue;
                    }
                }
                j++;
                continue;
            }

            // 检查是否进入多行注释
            const twoChars = line.substring(j, j + 2);
            
            // C/C++/Java/JS/C# 风格的多行注释 /* */
            if (twoChars === '/*') {
                // 检查是否是文档注释 /** */
                if (line[j + 2] === '*') {
                    inMultilineCommentType = 'doc';
                } else {
                    inMultilineCommentType = 'block';
                }
                inMultilineComment = true;
                j += 2;
                continue;
            }

            // Python/Ruby/YAML 风格的单行注释 #
            if (twoChars[0] === '#' && !isInString(line, j)) {
                break; // 剩余部分都是注释
            }

            // SQL 风格的单行注释 --
            if (twoChars === '--' && !isInString(line, j)) {
                break; // 剩余部分都是注释
            }

            // C/C++/Java/JS/C# 风格的单行注释 //
            if (twoChars === '//' && !isInString(line, j)) {
                break; // 剩余部分都是注释
            }

            // Lua/Ada 风格的单行注释 --
            if (twoChars === '--' && !isInString(line, j)) {
                break;
            }

            // HTML/XML 注释 <!-- -->
            if (line.substring(j, j + 4) === '<!--') {
                const endIndex = line.indexOf('-->', j + 4);
                if (endIndex !== -1) {
                    j = endIndex + 3;
                    continue;
                } else {
                    inMultilineComment = true;
                    inMultilineCommentType = 'block';
                    break;
                }
            }

            // 检查是否进入多行文档注释 /** */
            if (twoChars === '/**' && !isInString(line, j)) {
                const endIndex = line.indexOf('*/', j + 3);
                if (endIndex !== -1) {
                    j = endIndex + 2;
                    continue;
                } else {
                    inMultilineComment = true;
                    inMultilineCommentType = 'doc';
                    break;
                }
            }

            // 普通字符，添加到结果
            processedLine += line[j];
            j++;
        }

        // 如果处理后还有内容，添加到结果
        const trimmedLine = processedLine.trimEnd();
        if (trimmedLine.length > 0) {
            result.push(trimmedLine);
        } else if (lines[i].trim().length === 0) {
            // 保留空行以维持代码结构
            result.push('');
        }
    }

    return result.join('\n');
}

/**
 * 检查指定位置是否在字符串内
 */
function isInString(line: string, pos: number): boolean {
    let inSingleQuote = false;
    let inDoubleQuote = false;
    let inTemplateQuote = false;

    for (let i = 0; i < pos; i++) {
        const char = line[i];
        const prevChar = i > 0 ? line[i - 1] : '';

        // 跳过转义字符
        if (prevChar === '\\') {
            continue;
        }

        if (char === "'" && !inDoubleQuote && !inTemplateQuote) {
            inSingleQuote = !inSingleQuote;
        } else if (char === '"' && !inSingleQuote && !inTemplateQuote) {
            inDoubleQuote = !inDoubleQuote;
        } else if (char === '`' && !inSingleQuote && !inDoubleQuote) {
            inTemplateQuote = !inTemplateQuote;
        }
    }

    return inSingleQuote || inDoubleQuote || inTemplateQuote;
}

/**
 * 获取选中代码的语言标识符
 */
function getLanguageId(document: vscode.TextDocument): string {
    return document.languageId;
}

/**
 * 执行复制操作
 */
async function copyWithoutComments() {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showWarningMessage('请先打开一个文件');
        return;
    }

    const selection = editor.selection;
    
    if (selection.isEmpty) {
        vscode.window.showWarningMessage('请先选中一些代码');
        return;
    }

    const document = editor.document;
    const selectedText = document.getText(selection);
    const languageId = getLanguageId(document);

    // 移除注释
    const codeWithoutComments = removeComments(selectedText, languageId);

    // 复制到剪贴板
    await vscode.env.clipboard.writeText(codeWithoutComments);

    // 显示成功提示
    const originalLines = selectedText.split('\n').length;
    const resultLines = codeWithoutComments.split('\n').length;
    const removedLines = originalLines - resultLines;
    
    vscode.window.showInformationMessage(
        `✅ 已复制代码（去除注释）${removedLines > 0 ? `，移除了约 ${removedLines} 行注释` : ''}`
    );
}

/**
 * 插件激活时调用
 */
export function activate(context: vscode.ExtensionContext) {
    // 注册命令
    const disposable = vscode.commands.registerCommand(
        'copyWithoutComments.copy',
        copyWithoutComments
    );

    context.subscriptions.push(disposable);

    // 显示激活提示
    vscode.window.showInformationMessage('📋 Copy Without Comments 插件已激活！使用 Ctrl+Shift+C 或右键菜单复制无注释代码');
}

/**
 * 插件停用时调用
 */
export function deactivate() {}
