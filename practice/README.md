# Merge two Google Photos Takeout backups without mixing up the albums

[中文练习](#中文练习) · [日本語のファイル名で試す](ja/README.md) · [Open AlbumPorter](https://maxhan7.github.io/albumporter/#en) · [Download three practice ZIPs](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/AlbumPorter-Practice.zip)

Mia and Leo each have an album called **Trip**. Label the two accounts separately on import and keep the same label for every part of one account. Here are the actual personal copies from the exercise below, using generated photos. This combines backups on your computer. It does not change either Google account.

| Mia · Trip | Leo · Trip |
|:---:|:---:|
| <img src="result/sunset.jpg" width="290" alt="Sunset with a sailboat on the sea" /><br/>`Sunset.jpg` | <img src="result/sunset.jpg" width="290" alt="The same sunset under a different name" /><br/>`Dusk.jpg` |
| <img src="result/village.jpg" width="290" alt="A village on a cliff" /><br/>`Cliff.jpg` | <img src="result/mountain.jpg" width="290" alt="Mount Fuji behind a lake" /><br/>`Sunset.jpg` |
| [Mia.zip](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/result/Mia.zip) · [Index](result/Mia-Albums.json) | [Leo.zip](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/result/Leo.zip) · [Index](result/Leo-Albums.json) |

**Only Mia has a date for the shared sunset.** Open the two indexes above and look for the hash starting with `29eac4e69e2c`. The file is identical. Mia’s copy lists December 27, 2025. The sample includes no date for Leo’s copy, so his index leaves that field empty.

To see what each person can browse, extract the two example ZIPs into **separate folders**. Open each `Gallery.html` next to its `Photos` folder. [Check the ZIP hashes](result/SHA256SUMS.txt). The pictures above use the names from the original imports. The exported files have number prefixes.

## Reproduce this result

[Compare the two exported ZIPs in your browser](https://albumporter.golden-teal-7070.chatgpt.site/handoff?src=guide&lang=en). The online preview uses the two copies you get from this exercise. Check Mia.zip and Leo.zip against the same receipt. Only Mia.zip should match. You can also start with the original practice files below.

**Can your archive keep two different pictures with the same name, spot the same picture under another name and leave a private photo out of a handoff?** Try it on four generated photos. No personal library required.

[Get the practice kit, 393 KiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/AlbumPorter-Practice.zip) · [Checksum](SHA256SUMS.txt)

1. Extract the outer **AlbumPorter-Practice.zip** once. Leave the ZIP files in folders **A** and **B** compressed.
2. In a new desktop Chrome or Edge tab, open the app. You can disconnect now. Choose **Import ZIPs**. Enter **Mia** as the source, select both ZIPs in **A**, keep **In memory** selected and choose **Organize**.
3. Select **Import ZIPs** again. Choose **New source**, call it **Leo** and add the single ZIP in **B**. Don’t combine the two accounts under one name.
4. The overview should show **4 originals**, with **1 in both**. The two albums called **Trip** should have different covers. Open **Import log** to inspect the name collision and the locked folder. We included both on purpose.

![Practice result with two Trip albums and one shared photo](practice-en.png)

## What to look for

| Files you will see | Expected result |
|---|---|
| Mia’s `Sunset.jpg` and Leo’s `Sunset.jpg` | Different files. Mia has a sunset. Leo has a mountain. Both originals stay. |
| Mia’s `Sunset.jpg` and Leo’s `Dusk.jpg` | Identical bytes. One stored original with both sources attached. |
| Mia’s `Locked Folder/Tent.jpg` | Retained in the private archive. Omitted from her personal ZIP by default. |
| Two albums titled `Trip` | Each has two photos and keeps its own membership. |

Select **Export a copy** and **Personal copy**, then review each person separately. Leave the locked-folder option unchecked. Mia’s ZIP should have the sunset and the coastal village. Leo’s should have the sunset and the mountain. Select **Verify now** and choose the personal ZIP, then extract it and open `Gallery.html`. Both copies work without the original archive.

The in-memory workspace clears on refresh. With real photos, retain all original ZIPs and a separate backup. The full archive is unencrypted, including any locked-folder originals. A photo in a regular folder can still be exported even if it also appears in a locked one. Check the photos and embedded location data before sharing.

[Report a different result with this sample](https://github.com/MaxHan7/albumporter/issues/new/choose) · [Share a short vote](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=en#feedback). Please leave private files and filenames out of public reports.

## 中文练习

**两个 Google 相册账号里都有一本 Trip。** 导入时给两个账号分别命名，同一账号的后续分包继续用原来源名。下面就是练习包导出的两份个人副本，图片均为生成的示例。合并在本机进行，云端账号保持原样。

| Mia 的 Trip | Leo 的 Trip |
|:---:|:---:|
| <img src="result/sunset.jpg" width="290" alt="海上的日落和帆船" /><br/>`Sunset.jpg` | <img src="result/sunset.jpg" width="290" alt="改过名的同一张日落" /><br/>`Dusk.jpg` |
| <img src="result/village.jpg" width="290" alt="海边村庄" /><br/>`Cliff.jpg` | <img src="result/mountain.jpg" width="290" alt="湖畔的富士山" /><br/>`Sunset.jpg` |
| [下载 Mia.zip](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/result/Mia.zip) · [清单](result/Mia-Albums.json) | [下载 Leo.zip](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/result/Leo.zip) · [清单](result/Leo-Albums.json) |

**同一张日落，只有 Mia 的清单里有日期。** 打开上方两份清单，找摘要以 `29eac4e69e2c` 开头的原件。Mia 的记录是 2025 年 12 月 27 日。练习包里 Leo 的这张照片没有对应日期，他的清单就留空。两人的日期记录相互独立。

把两份 ZIP 分别解压到不同的目录，打开各自的 `Gallery.html` 就能看到收件人看到的相册。`Photos` 目录要与它放在一起。上表写的是导入时的原名，导出文件名前会多一个编号。[核对压缩包摘要](result/SHA256SUMS.txt)。

### 从三个原始分包开始练习

[在网页里对照导出的两份 ZIP](https://albumporter.golden-teal-7070.chatgpt.site/handoff?src=guide&lang=zh)。页面用的就是这套练习文件导出的两份个人副本。试着核对小满的交接单，只有 Mia.zip 应该通过。也可以从下方原始练习包开始操作。

**两张照片都叫 Sunset.jpg，应该合并吗？** 这个包里有四张生成的练习图，能验证同名冲突、改名后的重复文件，以及锁定目录里照片的导出范围。

[打开中文版](https://maxhan7.github.io/albumporter/#zh) · [下载练习包，393 KiB](https://raw.githubusercontent.com/MaxHan7/albumporter/main/practice/AlbumPorter-Practice.zip)

1. 只解压最外面的 **AlbumPorter-Practice.zip**。A 和 B 里面共三个 ZIP，原样保留。
2. 用桌面 Chrome 或 Edge 的新标签页打开应用。加载完成后可断网。点「导入 ZIP」，来源名填 **Mia**，同时选中 A 里的两包。保留「临时预览」，点「开始整理」。
3. 再次点「导入 ZIP」，选新来源，填 **Leo**，添加 B 中的一包。两个账号必须分开。
4. 你会看到 4 份不同原件，其中 1 份两人都有。两本都叫 Trip 的相册封面不同。查看「归档记录」，同名冲突和锁定目录提醒是特意安排的练习项。

![练习结果，两本同名相册及一张共有照片](practice-zh.png)

Mia 的 Sunset.jpg 是日落，Leo 的同名文件是雪山，应该保留两张。Leo 的 Dusk.jpg 与 Mia 的日落文件内容完全相同，应该合并存储并保留两个来源。

分别选「导出副本」和「个人副本」，保持锁定目录的选项不勾选。Mia 的包里应该是日落和海边村庄，Leo 的包里应该是日落和雪山。Mia 的帐篷照保存在私有归档，默认不进入个人副本。导出后点「立即核对」，选中个人 ZIP。解压后打开 `Gallery.html`。

临时图库在刷新后清空。操作真实照片时，请保留原始 ZIP 与独立备份。主归档未加密，任何持有者都能看到锁定目录内容。如果普通目录也有同一张照片，仍可能进入个人副本。分享前请自行检查照片与定位信息。

[反馈练习结果](https://github.com/MaxHan7/albumporter/issues/new/choose) · [匿名问卷](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide&lang=zh#feedback)。公开讨论请只使用练习文件名。
