# AlbumPorter

**Merge two Google Photos Takeout backups. Store shared photos once and keep each person’s albums.**

[Open the app](https://maxhan7.github.io/albumporter/#en) · [Download for offline use](https://github.com/MaxHan7/albumporter/releases/latest/download/AlbumPorter.html) · [Website](https://albumporter.golden-teal-7070.chatgpt.site/?src=github&lang=en) · [中文版](README.zh-CN.md) · [Google フォトの Takeout を整理する（日本語）](practice/ja/README.md) · [Leave feedback](https://albumporter.golden-teal-7070.chatgpt.site/?src=github&lang=en#feedback)

**Both accounts have an album called Trip.** [Compare the two finished albums](practice/README.md) or [check a ZIP against Mia’s receipt](https://albumporter.golden-teal-7070.chatgpt.site/handoff?src=github&lang=en). You can try both on your phone with generated photos.

**On a Windows PC?** [Get the offline starter kit](starter/README.md). One ZIP includes the app, a separate ZIP checker, practice files and two short videos. Extract it and open `00-Start-Here.html`.

**Four ZIPs downloaded, two still missing?** [Try a five-part export](parts/README.md) · [中文分包练习](parts/README.md#分包练习). [Troubleshoot failed downloads and get a printable checklist](parts/downloads.md).

![AlbumPorter. Merge Google Photos exports and keep a copy for each person.](images/cover.jpg)

AlbumPorter combines Google Photos Takeout ZIPs from different accounts on your own computer. It stores each identical original once, keeps track of every source and lets you give a person a copy of their photos and albums. The free public beta runs in a single HTML file. No account, cloud storage or installation required.

This repository hosts the downloadable app, user guide and issue tracker. It does not contain the development source tree. GitHub’s automatically generated source archives contain these repository files. Use the **AlbumPorter.html** or **AlbumPorter-0.2.0.zip** release asset for the application.

## A one-minute trial

[Watch a 24-second walkthrough](https://raw.githubusercontent.com/MaxHan7/albumporter/main/images/tour-en.mp4) · [Check the sample ZIP](copy/README.md)

One quick privacy check from the video is worth trying. Leave out **Marina.jpg** from Mia’s personal export. You should get [five originals and two albums](https://maxhan7.github.io/albumporter/copy/en/Gallery.html#en) in the ZIP. Reopen the export dialog and all six originals will be available again. This choice only affects that one copy.

1. [Download AlbumPorter.html](https://github.com/MaxHan7/albumporter/releases/latest/download/AlbumPorter.html) and open it in desktop Chrome or Edge. You can disconnect first. Prefer ZIP? [Get the complete offline kit](https://github.com/MaxHan7/albumporter/releases/download/v0.2.0/AlbumPorter-0.2.0.zip) and extract the kit to a new folder.
2. In the sample, Mia and Leo each have six photos. They share three. The archive stores nine different originals in total. Select **In both** to see the overlap. Their two albums named **Seaside** have different contents.
3. On Overview, select **Try a personal export**, then **Review photos**. Uncheck any file you want to leave out of this copy. Export the ZIP. Choose **Verify now** and select the saved ZIP to check it against its index.
4. Extract the personal ZIP into a new folder and open `Gallery.html`. Keep `Photos` next to it. The recipient needs only a browser. The included example photos were generated for this demo.

![Sample archive with two accounts and an overlap of three photos](images/overview.png)

## Using real backups

**Can two files with the same name and size be different photos?** [Try the four-file example](https://maxhan7.github.io/albumporter/takeout-same-name/). Two ways of merging the same backups both leave three files. One loses a mountain and keeps the sunset twice. Compare the results on your phone or check both ZIPs on your computer.

**Will the backup fit?** [Compare one drive with two](https://maxhan7.github.io/albumporter/takeout-disk-space.html#en) · [Get the offline disk calculator](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Space.zip) · [Example and file hashes](parts/downloads.md#will-180-gb-of-zips-fit-on-my-drive). Extract the tool ZIP and open `AlbumPorter-Space.html`. Enter the free space you see now and the ZIPs you still need to download. Leave the expanded size blank to see how much room is left for the archive. AlbumPorter reads independent ZIPs directly.

[Check your ZIPs first](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en). Keep one export together, enter its expected last part number and look for gaps or repeats. The checker reads ZIP directories to estimate space for recognized media and JSON before merging. It cannot verify the photos or predict exact savings. [See a worked example](https://albumporter.golden-teal-7070.chatgpt.site/takeout-zip-check.html#en).

**Want to try the import first?** [Practice with three small ZIPs](practice/README.md) containing a name collision, a renamed duplicate and a locked-folder photo. Check both recipients’ files against the expected results without using your own library.

- In [Google Takeout](https://takeout.google.com/) export Google Photos as ZIP. Record the number of parts, the accounts and the albums you selected. Keep the Takeout ZIPs compressed.
- Start with a small test set. Select **Import ZIPs**. Assign one unique source label per account. Add later parts under the same label. Importing your own data replaces the sample view.
- Use **Save to a folder** with a new, empty folder for a large archive. Do not write into your only copy of any photos. An in-memory library is temporary and clears on refresh.
- Open **Import log** and review skipped entries, date conflicts and possible gaps. Verify the files. If interrupted, reopen the same folder and add the original ZIP under the same source label. Use one writer at a time.
- For a handoff, choose **Personal copy**, confirm the source and album, and inspect what will go into the ZIP. If you remove a photo, the change applies to this export only. Your originals stay untouched.

[See a review before export](images/review.png) · [See an extracted gallery](images/gallery.png) · [Read the file and privacy guide](GUIDE.md)

## Important limits

- Only matching file lengths and SHA-256 hashes merge. Edited or recompressed photos stay separate. The app does not rewrite EXIF or reduce the initial Google download.
- The whole library is **unencrypted**. Anyone holding it can see all sources, filenames and raw JSON. Keep it private. Photos in personal copies may still include location or other identifying metadata. Review before sharing.
- Keep the original ZIPs and another backup. Integrity checks cannot show what Google left out. Only open HTML from sources you trust.
- [Read our Windows test results](CHECKS.md). Chrome and Edge each handled one synthetic original over 4 GiB. A separate four-ZIP test verified 10,000 distinct placeholders across two accounts. Start small with your own library.

## Feedback

[Share a three-question vote](https://albumporter.golden-teal-7070.chatgpt.site/?src=github&lang=en#feedback) or [report a reproducible problem](https://github.com/MaxHan7/albumporter/issues/new/choose). Please use the sample to describe the issue. **Do not attach private photos, archive indexes, ZIPs, screenshots of personal libraries or filenames.**

The beta is free. The main survey asks about a future stable release at $19 per household. The handoff exercise separately asks about a possible household edition with cross-ZIP comparisons and receipt checks. Those two features are a preview. No checkout or preorders are open.

[Releases and checksums](https://github.com/MaxHan7/albumporter/releases) · [Third-party notices](THIRD-PARTY.txt)

AlbumPorter is an independent utility and has no affiliation with Google.
