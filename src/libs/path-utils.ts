/**
 * GitHub 仓库路径规范化工具
 */

/**
 * 规范化单个 GitHub 路径片段或完整路径：
 * - 去除首尾空白
 * - 统一将反斜杠转为正斜杠
 * - 拆分路径段并移除空段及 `.`、`..` 段，避免前导/尾随 `/` 或连续 `//`
 */
export function normalizeGitHubPath(rawPath: string | null | undefined): string {
    if (!rawPath) {
        return "";
    }

    return rawPath
        .trim()
        .replace(/\\/g, "/")
        .split("/")
        .filter((segment) => segment !== "" && segment !== "." && segment !== "..")
        .join("/");
}

/**
 * 规范化拼接多个路径段为合法的 GitHub 仓库相对路径
 */
export function joinPath(...parts: Array<string | null | undefined>): string {
    return parts
        .map((part) => normalizeGitHubPath(part))
        .filter((part) => part !== "")
        .join("/");
}
