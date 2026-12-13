# 仓库与本地镜像的关系

```
_remote/tai.com/      ← 就是这个仓库，GitHub Pages 从这里部署
Official Homepage/    ← 本地工作副本，不接 git
```

## 改东西的流程

1. 在 `Official Homepage/` 里改、用 `python3 -m http.server` 预览
2. 把改动的文件拷进 `_remote/tai.com/`
3. `git add -A && git commit && git push`

**不要反向做**（把仓库整个盖到镜像上），除非先确认镜像里没有尚未提交的修改——
仓库可能带着镜像没有的另一个分支改动（比如 careers 页面）。

## 踩过的坑

`assets/locales.js` 曾经在仓库里直接改过（加 careers 词条），
本地镜像没同步。下一次整文件覆盖就把 careers 的中文全删了。

**改 locales.js 时永远做合并，不要整文件覆盖。**
