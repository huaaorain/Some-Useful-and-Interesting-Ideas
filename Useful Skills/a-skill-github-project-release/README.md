# 📦 A Skill: Github Project Release

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a></p>

[Useful Skills](../README.md) · [合集首页](../../README.md) · [GitHub 仓库](https://github.com/huaaorain/a-skill-github-project-release)

把一个本地项目发到 GitHub 时，这个 Codex skill 会整理源码、构建产物、项目首页和版本说明。

<p align="center"><a href="../../docs/previews/release-flow.svg"><img src="../../docs/previews/release-flow.svg" width="800" alt="原仓库的发布流程图。从左到右可以看到构建、文档、预检、草稿和版本目录五个阶段。"></a><br><em>原仓库的发布流程图。从左到右可以看到构建、文档、预检、草稿和版本目录五个阶段。</em></p>

## 主要特点

- **首次发布**　确定仓库名、可见性和许可证，生成发布配置，再按项目自身的构建方式准备安装包。
- **发布前检查**　核对源码提交、版本标签、README 徽章和附件清单，检查敏感信息与标签冲突。
- **交付读者**　人可读的文件清单说明该下载哪个包；机器可读的清单与 SHA-256 供脚本或读者复核。
- **后续维护**　校验草稿后公开版本，再刷新各语言首页的历史下载目录，保留旧版本入口。

## 开始使用

1. 解压 ZIP，将完整的 a-skill-github-project-release 目录放入 ~/.codex/skills/。
2. 在项目中调用 $a-skill-github-project-release，指定目标仓库、版本和需要分发的文件。

## 下载与文档

[a-skill-github-project-release.zip](https://github.com/huaaorain/a-skill-github-project-release/releases/download/v0.2.1/a-skill-github-project-release.zip)

[原项目文档](https://github.com/huaaorain/a-skill-github-project-release/blob/main/README.md) · [全部版本](https://github.com/huaaorain/a-skill-github-project-release/releases) · [原仓库配图](https://github.com/huaaorain/a-skill-github-project-release/tree/v0.2.1/docs/assets)

原项目的使用和分发遵循其自身授权条款。
