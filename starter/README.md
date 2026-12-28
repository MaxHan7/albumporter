# AlbumPorter offline starter kit

[Download the starter ZIP, 5.97 MiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/starter/AlbumPorter-Starter.zip) · [Checksum](SHA256SUMS.txt) · [中文说明](#中文说明)

Extract the outer ZIP to a new folder. Start with **00-Start-Here.html** in desktop Chrome or Edge. You can disconnect before opening it. Keep the three ZIP files in `Practice/A` and `Practice/B` compressed.

| File | Use it to |
| --- | --- |
| `00-Start-Here.html` | Read the bilingual photo handoff exercise and compare expected pictures. |
| `AlbumPorter.html` | Run the same v0.2.0 app as the [release](https://github.com/MaxHan7/albumporter/releases/tag/v0.2.0). |
| `AlbumPorter-Check.html` | Check for missing numbers, repeated numbers and estimated space before importing. |
| `Media/` | Watch a 24-second video in English or Chinese. No sound is needed. |
| `Practice/` | Import two fictional accounts with the same album name and one shared photo. |
| `SHA256SUMS.txt` | Check the nine other files in the extracted kit. |

**What the check can tell you.** Select the two files in A, then enter 2 as the expected last part. The checker should report zero missing numbers. Change it to 3 to see how a missing final part appears. Checking numbers does not validate file contents. Repeated selections count toward the estimate. The final size after merging will depend on the data.

**What to hand over.** Keep the full archive private. It is unencrypted. Send only the reviewed personal ZIP for that recipient. Embedded metadata may reveal the location. Use generated examples for public bug reports.

[Try the ZIP checker online](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en) · [Start with the app instead](https://maxhan7.github.io/albumporter/#en) · [More on privacy and limits](../GUIDE.md)

## 中文说明

[下载离线入门包，5.97 MiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/starter/AlbumPorter-Starter.zip) · [核对外层 ZIP](SHA256SUMS.txt)

1. 把外层 ZIP 解压到新文件夹。用桌面 Chrome 或 Edge 打开 **00-Start-Here.html**。可以先断网。保留 `Practice/A` 和 `Practice/B` 中的三个 ZIP，无需再次解压。
2. 打开分包检查工具，先选 A 里的两包。把预计末包号填成 2，编号应连续。改成 3，就能看到缺少 003。它只读 ZIP 目录，不能证明照片齐全或内容完好。
3. 回到入门页，按图示在应用中分别导入 Mia 和 Leo，逐份导出、核对个人副本。两个账号各有两张照片，共有一张日落。要看演示，打开 `Media/tour-zh.mp4`。
4. 真实资料请另存独立备份。完整归档没有加密，交给家人前请确认拿的是个人 ZIP，并检查原件中的定位信息。公开反馈请用练习文件，避免透露个人信息。

[在线检查分包](https://maxhan7.github.io/albumporter/takeout-zip-check.html#zh) · [直接打开应用](https://maxhan7.github.io/albumporter/#zh) · [返回中文说明](../README.zh-CN.md)
