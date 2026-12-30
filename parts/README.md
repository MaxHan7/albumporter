# Four ZIPs downloaded. Why are two still missing?

[中文分包练习](#分包练习) · [Download Count-Five.zip, 286 KiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/Count-Five.zip) · [Open the ZIP checker](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en) · [SHA-256](SHA256SUMS.txt)

A fictional Google Photos export runs from **001 to 005**. Try this on a computer with the six small practice ZIPs and generated photos. You can leave your own library alone.

1. Extract **Count-Five.zip** once. Leave the ZIPs inside **A** and **B** intact. In the checker, select all four from **A**. Leave the last part number blank. You see a gap at **002** and a repeat at **003**. The largest number you selected is **004**.
2. Enter **5** as the expected last part number. Now the checker can also flag **005**. Only three distinct numbers are present.
3. Add both ZIPs from **B** to the same list. Both gaps close. The repeat remains.
4. For this exercise, `REFERENCE.txt` identifies the December 24 copy as the reference. Remove **003 (1)** from the list only. You should see five files, zero missing numbers and zero repeats. Keep both copies on disk.

![Parts 001 and 004 are present. Parts 002 and 005 are missing. Two files share number 003.](parts-en.jpg)

### Why keep both copies?

Each **003** ZIP is **37,110 bytes**. Open them in separate folders and compare the two `Scene-003.jpg.supplemental-metadata.json` files. The JPEGs are identical, but `photoTakenTime.timestamp` differs by 86,400 seconds.

| ZIP ending | Capture time in the sidecar (UTC) | First 12 characters of ZIP SHA-256 |
| --- | --- | --- |
| `-003.zip` | 2025-12-24 12:00 | `a3f42aadfc56` |
| `-003 (1).zip` | 2025-12-25 12:00 | `e493adb6f0da` |

These dates come from a separate comparison. The checker reads ZIP directories and infers part numbers from filenames. It cannot choose the right copy, verify photo contents or prove that every photo is present. With a real export, compare against the original download list and keep an independent backup. A suffix alone cannot tell you what to discard.

[Back to AlbumPorter](../README.md) · [Give optional feedback without sending photos](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=en#feedback)

## 分包练习

**下载了 4 个 ZIP，怎么还缺 2 包？** 这份模拟的 Google 相册导出清单从 **001** 到 **005**。找一台电脑，跟着下面的步骤试一遍。练习里有六个小 ZIP，照片均为生成的示例图，无需使用自己的备份。

[下载练习包 Count-Five.zip，约 286 KiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/Count-Five.zip) · [打开分包检查](https://maxhan7.github.io/albumporter/takeout-zip-check.html#zh) · [核对 SHA-256](SHA256SUMS.txt)

1. 将 **Count-Five.zip** 解压一次。**A** 和 **B** 里的 ZIP 先保留原样。在检查器中选入 **A** 的四包，末包号留空。此时能看见缺 **002**，**003** 重号。选中的最大编号只有 **004**。
2. 对照清单，把预计末包号填成 **5**。这时会多报一个缺号 **005**。手里的四个文件只占了三个编号。
3. 在同一列表中加入 **B** 的两包。缺号归零，重号还在。
4. 这次练习的 `REFERENCE.txt` 指定 12 月 24 日那份为参考副本。只从检查列表中移除 **003 (1)**。此时应显示 5 个文件、0 个缺号、0 个重号。磁盘上的两份文件都留着。

![001 和 004 已收到，缺 002 和 005，003 出现两次。](parts-zh.jpg)

### 为什么先留着两份 003？

两包都是 **37,110 字节**。将它们分别解压到不同文件夹，打开各自的 `Scene-003.jpg.supplemental-metadata.json`。两张照片逐字节相同，`photoTakenTime.timestamp` 里的拍摄时间却相差 86,400 秒。

| ZIP 文件名结尾 | 附带的拍摄时间（UTC） | ZIP 的 SHA-256 前 12 位 |
| --- | --- | --- |
| `-003.zip` | 2025-12-24 12:00 | `a3f42aadfc56` |
| `-003 (1).zip` | 2025-12-25 12:00 | `e493adb6f0da` |

这里的日期是另行解包比对的结果。检查器读取 ZIP 目录，根据文件名推测编号，无法替你选定副本或验证照片内容。编号连续也不能证明照片齐全。处理真实导出时，请对照原始下载清单，另存独立备份，别仅凭文件名后缀决定删哪一份。

[回到 AlbumPorter](../README.zh-CN.md) · [自愿反馈，无需发送照片](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=zh#feedback)
