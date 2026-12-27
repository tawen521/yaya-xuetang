# 芽芽学堂

> 给小学一到六年级孩子的开源闯关学习游戏。打开就能练，进度跟着课本单元走。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![在线体验](https://img.shields.io/badge/在线体验-立即打开-2ea44f)](https://yaya-xuetang.apps.grok.bot)

芽芽学堂把语文、数学、英语和小学其他课程做成峡谷闯关。孩子答题、连击、升级；家长在家长页里选好年级和课本单元。默认从二年级开始，适合手机浏览器和微信内打开。

**[在线体验](https://yaya-xuetang.apps.grok.bot)** · [本地运行](#快速开始) · [家长同步课本](#家长同步课本) · [参与贡献](#参与贡献)

<p align="center">
  <img src="docs/images/lobby-desktop.png" alt="芽芽学堂大厅" width="720" />
</p>

<p align="center">
  <img src="docs/images/lobby-mobile.png" alt="芽芽学堂手机大厅" width="280" />
</p>

## 为什么用芽芽学堂

- **跟着课本练**：按统编语文、人教数学、人教新起点或 PEP 英语的册次和单元出题
- **玩着学会**：本单元排位赛、每日试炼、连击播报和段位晋级
- **一到六年级都能用**：家长页切换年级、上下册和各科当前单元
- **手机就能打开**：按 H5 适配，微信、iOS Safari、Android Chrome 都能用
- **有语音带着读**：神经语音播报题目和反馈，缺文件时退回浏览器朗读

## 孩子可以玩什么

| 课程 | 练习内容 |
| --- | --- |
| 语文 | 拼音认字、看字读音、组词、古诗填空、近反义词、量词、阅读 |
| 数学 | 口算、乘法口诀、表内除法、比大小、应用题、生活数学 |
| 英语 | 看图选词、听音选词、中英对对碰、拼单词、句子填空 |
| 其他课程 | 道德与法治、科学、音乐、美术、体育与健康、劳动、信息科技 |

默认课本：

- 语文：统编语文。二年级保留原有 2024 目录，其余年级按对应册次单元同步
- 数学：人教数学。二年级保留原有目录
- 英语：人教新起点，也可改成 PEP。二年级保留原有单元

阅读短文为原创，古诗使用公有领域作品。课文只同步单元名、课题和练习用字，不收录课文原文。

## 快速开始

### 直接使用

打开 [在线体验](https://yaya-xuetang.apps.grok.bot)，就可以开始玩。进度和星星保存在当前浏览器里。

### 本地运行

需要 Node.js 20 或更新版本。

```bash
git clone https://github.com/tawen521/yaya-xuetang.git
cd yaya-xuetang
npm install
npm run dev
```

浏览器打开终端里给出的本地地址。生产构建：

```bash
npm run build
npm run preview
```

`npm run build` 会生成静态文件，放到任意静态托管即可。

## 家长同步课本

长按右上角 **家长** 约 1 秒，进入家长页后可以：

- 选择一年级到六年级，以及上册或下册
- 选择各科当前单元
- 选择“只练当前单元”或“复习到当前单元”
- 选择英语教材（新起点 / PEP）
- 粘贴本周生字和英语单词

年级只在家长页切换，大厅只显示当前课本进度。

## 语音

仓库里的 `public/audio/` 已包含神经语音。页面会优先播放这些文件。

如需重新生成，先安装 Python 依赖和 `ffmpeg`：

```bash
python3 -m pip install edge-tts
npx tsx scripts/export-voice-items.ts
python3 scripts/generate_voices.py
```

生成结果写到 `public/audio/`。语音由 Microsoft Edge 神经语音合成，再分发或商用前请自行确认其使用条款。

## 参与贡献

欢迎一起把芽芽学堂做得更好。你可以：

- 试用后告诉我哪里不好用，或直接提 [Issue](https://github.com/tawen521/yaya-xuetang/issues)
- 补充题目、修正年级内容，或改进手机体验
- 提交 Pull Request 前先开一个 Issue，说明你想改什么

本地检查：

```bash
npm run lint
npm run build
```

## 许可证

[MIT](LICENSE)
