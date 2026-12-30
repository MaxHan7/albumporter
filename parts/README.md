# Four ZIPs downloaded. Why are two still missing?

[中文分包练习](#分包练习) · [Download Count-Five.zip, 286 KiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/Count-Five.zip) · [Open the ZIP checker](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en) · [SHA-256](SHA256SUMS.txt)

A fictional Google Photos export runs from **001 to 005**. Try this on a computer with the six small practice ZIPs and generated photos. You can leave your own library alone.

Still waiting on your real files? [Troubleshoot a failed download](downloads.md) or [mark parts on a fillable PDF](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Parts-en.pdf).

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

### What happens to the photo with two dates?

The [main app](https://maxhan7.github.io/albumporter/#en) can flag the conflict during import. Both personal copies below contain the same five original JPEGs. The only difference in these two exported `Albums.json` files is the date for **Scene-003.jpg**.

| Files used in a fresh library | Date field for the sunset | Exported index |
| --- | --- | --- |
| All six ZIPs, including both copies of 003 | `[]` | [Both copies, lines 21–33](both-Albums.json#L21-L33) |
| The five ZIPs in the reference list | `["2025-12-24"]` | [Reference set, lines 21–35](reference-Albums.json#L21-L35) |

1. In a new tab, select **Import ZIPs**. Enter **Count Five** as the source, choose the four ZIPs in **A**, use **In memory**, then **Organize**.
2. Import the two ZIPs in **B**. This time choose **Continue with Count Five**. If you typed the name again and see “This source already exists”, switch the source dropdown. Your selected ZIPs stay in place.
3. Open **Import log → Review uncertain dates**. Select the sunset to see both filenames. AlbumPorter leaves the date blank for this conflict. It does not change the JPEG.
4. Go to **Overview → Export a copy**. Select **Count Five**, review the five photos, export and verify the ZIP. Open its `Albums.json` and find `Scene-003.jpg`. The original sidecars stay out of the personal copy.
5. To reproduce the second row, open a **fresh tab** and repeat, omitting only `-003 (1).zip` from the first selection. Use the fictional reference list for this choice. Keep your original files.

![The sunset has two source entries and a warning about ambiguous dates in AlbumPorter.](review-en.jpg)

[Back to AlbumPorter](../README.md) · [Give optional feedback without sending photos](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=en#feedback)

## 分包练习

**下载了 4 个 ZIP，怎么还缺 2 包？** 这份模拟的 Google 相册导出清单从 **001** 到 **005**。找一台电脑，跟着下面的步骤试一遍。练习里有六个小 ZIP，照片均为生成的示例图，无需使用自己的备份。

[下载练习包 Count-Five.zip，约 286 KiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/Count-Five.zip) · [打开分包检查](https://maxhan7.github.io/albumporter/takeout-zip-check.html#zh) · [核对 SHA-256](SHA256SUMS.txt)

自己的文件还没下齐？可以先看[下载失败排查](downloads.md#下载失败怎么排查)，或[下载可勾选的分包清单](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Parts-zh.pdf)。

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

### 一张照片有两个拍摄日期，导出时用哪个？

[主程序](https://maxhan7.github.io/albumporter/#zh)在导入时能标记这组冲突。两次个人副本都保留了相同的五张原图。实际导出的两份 `Albums.json` 只有 **Scene-003.jpg** 的日期字段不同。

| 在空白图库中导入的文件 | 日落照片的日期字段 | 实际导出的清单 |
| --- | --- | --- |
| 全部六包，含两份 003 | `[]` | [两份都选，第 21–33 行](both-Albums.json#L21-L33) |
| 练习清单指定的五包 | `["2025-12-24"]` | [只选参考副本，第 21–35 行](reference-Albums.json#L21-L35) |

1. 新开一个标签页，点「导入 ZIP」，来源名填 **Count Five**，选入 **A** 中四包，选「临时预览」，点「开始整理」。
2. 再导入 **B** 的两包。这次在来源下拉框选 **「继续导入到 Count Five」**。如果重输名字后出现「来源名已存在」，直接切换下拉选项，刚选的文件还在。
3. 打开「归档记录 → 查看日期待核对的原件」，点开日落照片，可见两份分包的文件名。遇到这组冲突，程序将日期留空，保留照片原有内容。
4. 回到「概览 → 导出副本」，选 **Count Five**，逐张检查后导出并核对 ZIP。打开副本中的 `Albums.json`，搜索 `Scene-003.jpg`。原始附属 JSON 不随个人副本导出。
5. 要复现第二行，**另开一个新标签页**重做一遍。首次选择 A 时，根据这次练习的模拟清单略过 `-003 (1).zip`。磁盘上的两份原文件都保留。

![主程序中的日落照片显示两条来源记录和日期待核对提示。](review-zh.jpg)

[回到 AlbumPorter](../README.zh-CN.md) · [自愿反馈，无需发送照片](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=zh#feedback)
