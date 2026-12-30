# Files, storage and privacy

[English quick start](README.md) · [中文说明](README.zh-CN.md)

## Choose a workspace

[Compare one drive with two](https://maxhan7.github.io/albumporter/takeout-disk-space.html#en) · [比较同盘和分盘的用量](https://maxhan7.github.io/albumporter/takeout-disk-space.html#zh) · [Worked example](parts/downloads.md#will-180-gb-of-zips-fit-on-my-drive) · [中文示例与下载](parts/downloads.md#下载失败怎么排查). The calculator works before or after a download. You type numbers only. It does not open files, measure your drives or send your estimates. Use **Start blank** for a fresh plan.

Enter the free space on the drive where you will build the archive. Add only **new** downloads, the expanded media and JSON for **all** parts, any new exports on this drive, and a margin you choose for indexes, temporary files and disk overhead. A second drive can hold the new ZIPs. Check that drive separately. The calculation does not assume any savings from merging identical files. Keep room for an independent backup as well.

For offline use, [download the calculator ZIP](https://raw.githubusercontent.com/MaxHan7/albumporter/main/parts/AlbumPorter-Space.zip), [check its SHA-256](parts/Space-SHA256.txt), extract it and open `AlbumPorter-Space.html`. This separate tool is not included in the v0.2.0 starter kit.

[Check the limits we tested](CHECKS.md). A large file and a large number of files can stress different parts of a migration. Try a small representative export before committing a full drive.

If you have many Takeout parts, start with the [ZIP checker](https://maxhan7.github.io/albumporter/takeout-zip-check.html#en). This companion tool reads the ZIP directories locally. It checks each recognized filename sequence against the last part number you supply. Without that number, it only checks through the highest selected number. A repeated number can still belong to a different file. Keep the originals. An estimate counts every selected, recognized media and JSON entry, including repeats. Leave more room for missing parts, indexes, future exports and backups.

For an offline run, the [starter kit](starter/README.md) includes both tools, the videos and a three-ZIP exercise. It contains the exact v0.2.0 app from Releases.

| Mode | Use | How to return |
|---|---|---|
| Sample | Two fictional accounts with three ZIPs | Reopen the app |
| In memory | A small first trial, up to about 192 MiB of expanded files | Save the whole library before closing, extract it into an empty folder, then open it |
| Save to a folder | Large imports in desktop Chrome or Edge | Choose **Open library** and select the folder with AlbumPorter.json |

Work from a separate copy of trusted Takeout ZIPs. The files should be independent ZIPs, not an encrypted file, spanned ZIP or TGZ. Keep space for the original ZIPs, unique originals, JSON sidecars, indexes and any new export. Choose a filesystem that can hold large files. Downloads over 256 MiB of selected content require direct writing to a new ZIP via the browser’s save dialog. A nonempty target is refused.

## What goes where

| Personal ZIP | Whole library |
|---|---|
| Photos, videos and other selected media in `Photos` | All imported originals in `Media` |
| `Albums.json` with the selected source and scope | All album references and names |
| `Gallery.html` for the recipient | A gallery with all sources |
| No raw sidecars or source ledger | `Sidecars`, `Sources.csv`, `AP-Index` and `AlbumPorter.json` for review and resuming |

Anyone holding a whole library can see everything. Physical access to the archive grants access to its contents. The app does not encrypt files or create different account permissions. Keep separate backups on secure storage.

A personal ZIP starts with detected trash and locked paths excluded. Language variants may be missed. If an identical photo also appears in a regular folder, it may still be exported. **Review photos** lets you uncheck individual files. The exclusion follows identical copies for that source during the current personal export dialog. It resets when the dialog closes. It does not change the archive or apply to whole-library exports. Original files can contain GPS and other metadata.

## Check a download

Find the hash for your exact version in the same [release](https://github.com/MaxHan7/albumporter/releases). On Windows, run the following in the download folder.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\AlbumPorter.html
```

On macOS, use `shasum -a 256 AlbumPorter.html`. On Linux, use `sha256sum AlbumPorter.html`. These checks detect differences in the downloaded file. Only use trusted distribution channels.

## Interrupted or incomplete work

- If the browser closes, reopen the same folder and select the same original ZIP under its original source label. Do not use multiple writers. A committed part can be checked or repaired. A partially processed segment may be repeated.
- Keep the ZIPs and folder intact if a checksum fails. Restore a verified backup or start in another empty folder. Never edit the archive journal or delete the only copy.
- A missing-part warning can detect some gaps in a numbered series. It cannot tell how many parts the last download should have contained. Compare against Takeout yourself.
- Inspect skipped files, review sample dates and try opening important media. An archive check is a file consistency test. It cannot confirm that a video plays or that an export is complete. RAW, HEIC and certain video formats may require a separate viewer.
- A personal ZIP is a handoff for one recipient. To resume merging accounts, open the whole library instead.

## Support

[Send fixed-choice feedback](https://albumporter.golden-teal-7070.chatgpt.site/?src=guide#feedback) or [open an issue](https://github.com/MaxHan7/albumporter/issues/new/choose). Use generated sample files to demonstrate problems. No operator needs your photos, credentials, raw metadata or folder paths.
