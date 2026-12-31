# AlbumPorter 家庭相册归档

**合并两个 Google 相册账号的 Takeout 备份。合照只存一份，家人各自保留相册。**

[直接打开应用](https://maxhan7.github.io/albumporter/#zh) · [下载离线版](https://github.com/MaxHan7/albumporter/releases/latest/download/AlbumPorter.html) · [官网](https://albumporter.golden-teal-7070.chatgpt.site/?src=github&lang=zh) · [English](README.md) · [日本語ガイド](practice/ja/README.md) · [公测反馈](https://albumporter.golden-teal-7070.chatgpt.site/?src=github&lang=zh#feedback)

**两人都有一本叫 Trip 的相册，合并后会混在一起吗？** [并排看两本相册](practice/README.md#中文练习)。每人都能拿走那张共同的日落，也能保留自己那张独有的照片。公测版免费，文件在本机处理。

**用手机看效果**　[打开小满收到的五张照片](https://maxhan7.github.io/albumporter/copy/zh/Gallery.html#zh)，或[试一遍交接](https://albumporter.golden-teal-7070.chatgpt.site/handoff?src=github&lang=zh)。先对照两张同名照片，再试试拿错 ZIP 会怎样。两组练习都用生成的示例图。

## 先试示例

**同名、同大小，能直接去重吗？**　[看四个文件的对照](https://maxhan7.github.io/albumporter/takeout-same-name/zh.html)。两种整理方法都剩三个文件，其中一种却丢了雪山，留下两份日落。手机上可以直接核对，电脑上可以下载练习包再分别导出。

**[分包练习](parts/README.md#分包练习)**　下载了 4 个 ZIP，怎么还缺 2 包？用六个小文件试一次，找出缺失的末包，再看看两份一样大的 `003` 里有什么不同。还没下齐时可以先看[下载失败排查与可打印清单](parts/downloads.md#下载失败怎么排查)。

[下载离线入门包](starter/README.md#中文说明)。把应用、分包检查、练习文件和中英文视频一次带走。解压后打开 `00-Start-Here.html`，后续练习可以断网完成。

想走一遍真实导入流程，可以用这套[三个 ZIP 的练习包](practice/README.md#中文练习)，试试同名不同图、同图不同名和锁定目录。附有可自行比对的预期结果。

[观看 24 秒中文演示](https://raw.githubusercontent.com/MaxHan7/albumporter/main/images/tour-zh.mp4) · [核对示例 ZIP](copy/README.md#小满收到的副本)

可以按视频做一次交接检查。在小满的副本中取消勾选 **Marina.jpg**，导出的 ZIP 应当只有 5 份原件、2 本相册。重新打开导出窗口时，6 份原件仍然都在。这个选择只影响当次副本。

1. 下载 `AlbumPorter.html`，用桌面版 Chrome 或 Edge 打开。无需安装、登录或联网。也可[下载便携 ZIP](https://github.com/MaxHan7/albumporter/releases/download/v0.2.0/AlbumPorter-0.2.0.zip) 后解压到新目录。请在 Releases 里选择带产品名的文件，GitHub 的 Source code 压缩包仅含公开文档等仓库资料。
2. 小满和阿远各有 6 张照片，其中 3 张相同。合并后只存 9 张。打开两本同名的《海边日记》会看到不同内容。示例照片均为生成图。
3. 点「试导出个人副本」，用「逐张检查」取消勾选不想交出去的照片。点「导出 ZIP」，完成后用「立即核对」选择刚下载的个人压缩包。
4. 把个人 ZIP 解压到空文件夹，打开 `Gallery.html` 即可离线浏览。移动时要带上同级 `Photos` 文件夹。

![两份示例图库的内容对比](images/chinese.png)

## 使用真实文件

**硬盘装得下吗？** [比较同盘和分盘的用量](https://maxhan7.github.io/albumporter/takeout-disk-space.html#zh) · [下载离线空间计算器](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Space.zip) · [示例和校验值](parts/downloads.md#下载失败怎么排查)。解压工具包，打开 `AlbumPorter-Space.html`。填当前可用空间和还要下载的 ZIP 大小。暂时不知道展开量就留空，先看有多少空间留给归档。独立的 Takeout ZIP 可以直接导入。

[查看 Windows 实测和试用方法](CHECKS.md#中文实测)。Chrome 与 Edge 分别通过了单个超过 4 GiB 的合成原件测试。另一组四分包测试核对了两人合计 10,000 个不同原件的归属。真实图库建议先从小范围试起。

可以先[检查 ZIP 分包](https://maxhan7.github.io/albumporter/takeout-zip-check.html#zh)。一次选择同一轮导出的 ZIP，填入预计末包号，确认缺号和重号。工具根据目录中可识别的媒体与 JSON 估算合并前的空间，不验证照片内容或预测准确节省量。[查看分包检查示例](https://albumporter.golden-teal-7070.chatgpt.site/takeout-zip-check.html#zh)。

- 在 [Google Takeout](https://takeout.google.com/) 只选择 Google 相册，选择需要的年份和相册，使用 ZIP。记录分包总数并保留全部原包。导入时无需解压 Takeout ZIP。
- 点「导入 ZIP」，给每个账号起一个不同的来源名。同账号后续的分包务必选择「继续导入到」对应来源。先试小包，再导入重要资料。
- 实际备份建议选「保存到文件夹」，指定一个新的空文件夹。临时预览上限约 192 MiB，关闭或刷新后会清空。中断时重新打开原归档，用原来源名添加相同 ZIP。不要同时用多个窗口写同一个目录。
- 到「归档记录」检查跳过项、缺号和日期冲突，执行校验。交给家人请选择「个人副本」，确认来源与照片范围。手动排除只影响这次的个人导出。
- 内容长度与 SHA-256 一致的文件才会合并。不会自动删改原包、写回 EXIF 或合并修图版本。只能减少导出后的本地占用。程序不能证明云端没有遗漏，请保留原 ZIP 与另一份独立备份。

**注意隐私**　完整归档未加密，里面的所有来源、原始文件名及 JSON 都能看到。个人副本也可能含 GPS 等原始信息。分享前请核对文件，只打开可信来源的 HTML。

[提交反馈](https://albumporter.golden-teal-7070.chatgpt.site/?src=github&lang=zh#feedback)或[用示例报告问题](https://github.com/MaxHan7/albumporter/issues/new/choose)。请勿在公开工单中附照片、压缩包、真实路径或个人资料。当前为免费公测，问卷中的 19 美元买断仅用于了解付费意愿，不接受预订或付款。

主页问卷评估未来稳定版。线上交接练习单独询问是否需要家庭版的跨副本对照和交接单核对。这两项新功能仅供预览。

本项目为独立开发的应用，与 Google 无隶属关系。
