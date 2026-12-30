# When a Google Photos Takeout download fails

[中文排查与分包清单](#下载失败怎么排查) · [Fillable ZIP checklist, US Letter](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Parts-en.pdf) · [Check file hashes](Checklist-SHA256.txt)

**First find out where the transfer stopped.** You can use the checklist before you have a complete set. AlbumPorter works with ZIPs you have saved to your computer. It cannot fetch a missing part, access your Google account or finish a cloud transfer.

| What happened | What to try |
| --- | --- |
| The export fails before you receive any files | Sign in to [Google Takeout](https://takeout.google.com/) yourself. If available, try Google Photos alone and a smaller selection. Choosing a lower maximum ZIP size changes how the download is split. It does not reduce your selection. [Google’s download instructions](https://support.google.com/accounts/answer/3024190?hl=en) |
| The destination fails | Check the delivery choices currently available in your account. If you can receive the link, try downloading to a computer with sufficient space. Check [Google’s current notices](https://support.google.com/accounts/answer/3024190?hl=en) before retrying the same destination. |
| One download keeps stopping | Record its number and keep any partial download separate. Use the original list to retry that part while it is available. [Google says](https://support.google.com/accounts/answer/3024190?hl=en) archives usually expire after about seven days and have a five-download limit per archive. Follow your actual deadline. |
| A link has expired | Request a fresh export. Give the new request its own folder and worksheet. Part 003 in a later request may contain different photos. |
| The numbers look complete but an archive will not open | Keep both the failed file and any replacement. Check the original list, ZIP readability and the import log before sharing. Leave the originals and another backup intact. |

## Keep one sheet per request

1. Download the [blank PDF](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Parts-en.pdf). Open it in a PDF reader that supports forms or print the pages you need. Use a short batch code, the last number on the download list and the deadline if shown. Keep account names, file names and private links out of the sheet.
2. Mark each finished number once. With **001, 003, 003 (1), 004** and an expected last number of **005**, check only **001, 003, 004**. Record **002, 005** as missing and **003** as repeated. Keep both files. [Try those four ZIPs](README.md).
3. Save a copy with your changes and reopen it to check the marks. The two pages cover 001 to 200. Ignore boxes beyond the last number. For larger sets, check the full list on a computer.
4. In the [free ZIP checker](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en), choose the actual ZIPs from one request. Enter the last part from the original list. Without it, the checker can only look up to the largest selected number. It reads ZIP directories and filenames. It does not verify every file or prove all cloud photos were exported.

No form data is submitted by this PDF. Its two links open websites. The sheet counts numbers by hand. The ZIP checker works with your files locally.

[Return to AlbumPorter](../README.md) · [Optional feedback, no file upload](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=en#feedback)

## 下载失败怎么排查

[下载可填写的 A4 分包清单](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Parts-zh.pdf) · [文件校验值](Checklist-SHA256.txt) · [直接检查手里的 ZIP](https://maxhan7.github.io/albumporter/takeout-zip-check.html#zh)

**先看卡在哪一步。** 导出没完成时就可以用清单记进度。AlbumPorter 处理电脑上已有的 ZIP，无法代你登录 Google、取回缺包或修复云端传输。

| 遇到的情况 | 可以先做什么 |
| --- | --- |
| 还没拿到文件，导出就失败了 | 自己登录 [Google 导出](https://takeout.google.com/)。尝试只选 Google 相册，在页面可选时缩小本轮范围。调小每包的大小上限只会改变分包方式，所选内容仍然一样。[Google 下载说明](https://support.google.com/accounts/answer/3024190?hl=zh-Hans) |
| 导出到另一个云盘失败 | 先看自己账号里有哪些可用的提供方式。如果能收到下载链接，可以试着下载到空间充足的电脑。重试同一目的地前，也可查看 [Google 英文帮助中的服务提示](https://support.google.com/accounts/answer/3024190?hl=en)。 |
| 有一包总是下载中断 | 记下编号，把未完成的文件单独放好。原清单还有效时，找到对应编号再下载。[Google 的说明](https://support.google.com/accounts/answer/3024190?hl=zh-Hans)提到归档通常约七天过期，每个归档文件最多下载五次。截止时间以你的页面为准。 |
| 下载链接已过期 | 重新申请导出，另建文件夹和清单。新旧两轮的 003 可能包含不同照片，不能直接混在一起补号。 |
| 编号齐全却有 ZIP 打不开 | 先保留原包和重下的文件。分发前核对下载清单、文件可读性和导入日志。保留原件和另一份独立备份。 |

### 每次导出用一份空白清单

1. [下载 PDF](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Parts-zh.pdf)，用支持表单的阅读器打开，也可以按需打印。填写简短代号、清单上的末包号和页面提示的截止日期。不填账号、文件名或私人链接。
2. 每个编号只勾一次。例如最后一包是 **005**，手里有 **001、003、003 (1)、004**，只勾 **001、003、004**。缺号栏写 **002、005**，重号栏写 **003**。两份文件都先保留。[用四包示例试一次](README.md#分包练习)。
3. 勾选后另存一份，重新打开确认勾选还在。两页覆盖 001 到 200，末包号以后的空格不用管。超过 200 包时，请在电脑上核对完整列表。
4. 打开[免费分包检查器](https://maxhan7.github.io/albumporter/takeout-zip-check.html#zh)，选入同一轮下载的 ZIP，填写原清单上的末包号。留空时只能查到已选的最大编号。工具只读文件名和 ZIP 目录，无法验证每份内容，也无法证明云端照片一张没漏。

PDF 由你手动勾选，没有提交功能。点击其中的两个链接才会打开网页。分包检查器在本机读取你选中的文件。

[返回 AlbumPorter](../README.zh-CN.md) · [自愿反馈，无需上传文件](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=zh#feedback)
