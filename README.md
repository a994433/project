# ZERO ENGLISH（免费网页应用版）

这是面向 iPhone / iPad Safari 的零费用 PWA 原型。无需 Mac、Apple 开发者会员、Expo EAS 或 App Store 账号。

## 当前功能
- 儿童英语训练营首页
- 5 个基础单词、中文释义和例句
- 使用设备自带英语语音合成播放单词与例句
- 选择题闯关和星星奖励
- 家长区昵称设置
- 使用 localStorage 在当前设备保存昵称与星星
- PWA manifest 与 Service Worker 离线缓存

## 在 iPhone / iPad 使用
部署到支持 HTTPS 的静态网站后，用 Safari 打开网址，点分享按钮，再选“添加到主屏幕”。

## 免费限制
- 此版本不需要付费账号或服务器运行费用。
- 要获得公开网址，需要选择免费静态托管。当前 GitHub 仓库是 private；GitHub Free 对私有仓库的 Pages 发布有限制。可以保留仓库私有并由用户连接免费的 Cloudflare Pages，或在用户明确同意后改为公开仓库并使用 GitHub Pages。
- 当前语音是设备本地 TTS，不含语音识别、实时 AI 对话或 3D 模型。
- 赛罗奥特曼名称、造型及官方素材需权利方授权；当前使用原创 Z 字徽章占位。
- 儿童数据只保存在本机浏览器，不上传录音。

## 本地预览
直接用任意静态 HTTP 服务打开项目根目录。