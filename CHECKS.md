# What we tested before using a real library

[中文实测](#中文实测) · [Free beta v0.2.0](https://github.com/MaxHan7/albumporter/releases/tag/v0.2.0) · [Check your ZIPs](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en)

**Try a small copy first.** We tested two different limits on Windows with Chrome 159 and Edge 159, using the published single-file app. The first test stressed file size. The second stressed the number of files and their metadata. The results are from the project team, using synthetic data on one computer.

## One original over 4 GiB

A single simulated media file contained 4,362,076,283 bytes. Each 4 MiB block carried its own start and end offsets. The last block was deliberately short. The input ZIP64 also contained a JSON timestamp. The original’s SHA-256 was computed independently while writing the input.

| Observed on this machine | Chrome | Edge |
| --- | ---: | ---: |
| Select ZIP, import and save | 83.16 s | 68.27 s |
| Export to an empty target | 28.54 s | 28.43 s |
| Read and verify the personal ZIP | 18.23 s | 17.70 s |
| Bytes in the personal ZIP | 4,362,084,667 | 4,362,084,667 |

Both runs used browser file handles in an isolated, offline profile. The test substituted the system file pickers with handles to browser-managed storage. It checked that a pre-existing nonempty file stayed intact, the new copy used ZIP64, its index contained the original byte count and digest, and the recipient check passed. Your own drive, file picker, permissions and available space can affect the outcome. No video playback was tested.

## Four ZIPs with 24,000 entries

We created two accounts with two independent ZIPs each. Each account had 6,000 media placeholders of 512 bytes and 6,000 matching JSON files. Each JSON lived in the other part of the same account’s export. Dates differed by one week between accounts, even for shared originals. All 60 album names occurred in both accounts.

- The two inputs had 2,000 identical originals under different filenames. Their remaining filenames matched across accounts but the contents differed.
- We imported both accounts in memory, exported both personal ZIPs and ran the app’s recipient check on each.
- We then read the saved ZIPs separately. For every file we compared its SHA-256, original name, source, UTC date and album membership to the generated input. Each copy had 6,000 originals in 60 albums. Their intersection held 2,000 originals and their union held 10,000. Both browsers passed.

The small placeholders let us check many relationships without moving a real library. These timings and counts cannot predict how fast a terabyte of photos will import. The test does not establish support for every Takeout layout, metadata variant or file format.

## Repeat the part that matters to you

1. [Try two copies on your phone](https://albumporter.golden-teal-7070.chatgpt.site/handoff?lang=en&src=guide) or [use the three practice ZIPs on a PC](practice/README.md). Both use fictional examples.
2. With a backup safely stored elsewhere, start a small test in a new empty folder. Keep one source name per account. Review missing part warnings and skipped files.
3. Export one personal copy and verify the saved ZIP. Extract it in a new folder, open `Gallery.html`, and compare several known items, their dates and album membership to the originals. Open a video in a trusted player if playback matters. Review location data before sharing.
4. Keep the source ZIPs and another backup. A matching digest confirms consistency with the index. It cannot establish who sent it or show whether the original export was complete.

## 中文实测

**先拿小范围备份试一遍。** 项目团队在同一台 Windows 电脑上，用 Chrome 159 和 Edge 159 测了已发布的 v0.2.0 单文件应用。两组独立测试分别检查单个大文件和大量小文件。使用合成数据，全程断网。

| 检查内容 | 实际结果 |
| --- | --- |
| 单个合成媒体原件超过 4 GiB | 原件 4,362,076,283 字节。两个浏览器均成功导入并写出 4,362,084,667 字节的个人 ZIP64。已有内容的目标文件未被覆盖 |
| 新导出的 ZIP 与原件是否一致 | 在生成输入文件时单独计算摘要。导出清单中的长度与摘要相符，收件端的整包检查通过 |
| 4 个分包共 24,000 条记录 | 两个来源各 6,000 份媒体和 6,000 份 JSON，媒体与相应的 JSON 分放在同一来源的不同 ZIP |
| 内容重复、文件名和日期不一致 | 两人有 2,000 个内容相同、名字不同的原件，其他文件同名但不同内容。两人日期相差一周，相册名完全相同 |
| 分发结果 | 分别读回两人的副本，各 6,000 份原件和 60 个相册。两份相交 2,000 份，合计 10,000 个不同原件。逐个核对摘要、文件名、来源、UTC 日期和相册归属通过 |

大文件测试使用浏览器管理的隔离存储，用文件句柄代替系统选择框。不同硬盘、文件系统和权限可能影响结果。小文件测试在内存里进行，每个占位媒体仅有 512 字节。以上结果不保证所有实际图库都能无误迁移，也没有验证视频播放或 TB 级整库速度。

1. 先用手机[对照两份示例副本](https://albumporter.golden-teal-7070.chatgpt.site/handoff?lang=zh&src=guide)，也可在电脑上[导入三个练习 ZIP](practice/README.md#中文练习)。
2. 保留一份独立备份。选小范围的真实导出，在单独的空目录里试。每个账号使用不同来源名。核对分包数量和跳过的项目。
3. 导出个人副本并核对保存的 ZIP。解压到新目录，打开 `Gallery.html`。选几张自己熟悉的照片，对照日期和相册，另用可信播放器试播重要视频。分享前检查原始定位等信息。
4. 保留原始 ZIP 与独立备份。核对只能确认文件与清单一致，不能证明发送者身份或原始导出的完整性。

## Build checked

The SHA-256 of the tested `AlbumPorter.html` is listed in [the release manifest](SHA256SUMS.txt).

```text
1acc35ba1674219b5c1da135c64860f01066ead53f17c02cf6df8eeb410a8e6e
```
