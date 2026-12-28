# Measurements: before, change, after

Every number on the story pages comes from here. All tests ran on one computer (4 cores, 4 GB of memory) in December 2026. They compare two versions under equal conditions. They are not promises about a live server.

## Websites

Lighthouse 12, simulated phone, local server with compression. Each row is the middle of three runs, one at a time, with all three scores in brackets. Times are in milliseconds, weight in KB.

| Site | Round | Speed | Access. | SEO | First text | Largest item | Blocked | Shift | Weight |
|---|---|---|---|---|---|---|---|---|---|
| Ahmed Hakim | Before | 57 (58/57/57) | 96 | 100 | 7965 | 8721 | 0 | 0.017 | 1530 |
| Ahmed Hakim | First pass | 90 (90/90/91) | 96 | 100 | 2431 | 3211 | 0 | 0.017 | 458 |
| Ahmed Hakim | Second pass | 95 (99/88/95) | 96 | 100 | 1969 | 2650 | 0 | 0.012 | 459 |
| Dr. Sara Ragab | Before | 90 (90/90/89) | 95 | 100 | 2752 | 3052 | 33 | 0.009 | 1263 |
| Dr. Sara Ragab | First pass | 95 (95/95/93) | 100 | 100 | 1967 | 2672 | 30 | 0.01 | 309 |
| Hotel Pro | Before | 58 (54/61/58) | 76 | 82 | 3319 | 5226 | 609 | 0 | 610 |
| Hotel Pro | First pass | 79 (79/79/80) | 100 | 100 | 2862 | 4341 | 72 | 0.017 | 448 |
| Hotel Pro | Second pass | 83 (86/82/83) | 100 | 100 | 3053 | 3759 | 33 | 0.017 | 447 |
| Khaled Nasser | Before | 70 (70/70/71) | 100 | 100 | 4678 | 4828 | 0 | 0 | 702 |
| Khaled Nasser | First pass | 92 (92/94/84) | 100 | 100 | 1679 | 2602 | 238 | 0 | 273 |
| Luxe Dental | Before | 69 (69/79/63) | 95 | 100 | 2411 | 4217 | 247 | 0 | 464 |
| Luxe Dental | First pass | 85 (85/86/85) | 100 | 100 | 2725 | 3572 | 86 | 0 | 495 |
| Luxe Dental | Second pass | 87 (87/87/83) | 100 | 100 | 2783 | 3307 | 126 | 0 | 373 |
| SmartQ app | Before | 91 (91/91/90) | 100 | 100 | 1899 | 3279 | 87 | 0.003 | 491 |
| SmartQ app | First pass | 96 (97/95/96) | 100 | 100 | 1912 | 2320 | 79 | 0.002 | 196 |
| Streamflow app | Before | 83 (78/83/83) | 81 | 90 | 2858 | 3277 | 145 | 0.108 | 1730 |
| Streamflow app | Second pass | 88 (85/88/88) | 100 | 100 | 2637 | 3156 | 133 | 0.01 | 290 |
| Streamflow app | After the design system | 89 (88/89/89) | 100 | 100 | 2571 | 3143 | 97 | 0.001 | 278 |
| Mostafa Nawareg (live, unchanged) | Only check | 67 (66/67/79) | 97 | 92 | 2598 | 4654 | 412 | 0 | 801 |

What each round changed:

| Site | First pass | Second pass |
|---|---|---|
| Ahmed Hakim | Icon font from 1.1 MB to 26 KB, own fonts, modern images | Fonts no longer hold back the page |
| Dr. Sara Ragab | Main image from 1 MB to 60 KB, tracking script after the page, labels | None needed |
| Hotel Pro | Later sections load on approach, first code from 296 to 92 KB, labels, repaired contact link | Opening text visible from the first paint |
| Khaled Nasser | Styles compiled once, 3D scene after the text, icon font from 319 to 23 KB | None |
| Luxe Dental | Smaller first image for phones, less movement code, readable colour | Opening text visible from the first paint |
| SmartQ app | Icons from 317 to 18 KB | None needed |
| Streamflow app | Fonts on the own server, pages loaded when opened, contrast, labels, logo from 1.4 MB to 3 KB. The score stayed at 83 | Footer no longer jumps (shift 0.108 to 0.010). The score rose to 88 |

Before and after screenshots at 1280 and 390 pixels had the same page heights. The remaining differences were the intended colours and animations caught mid-way.

## Streamflow server

50,000 invented songs, 20 connections, 10 seconds each.

| Test | Before | After |
|---|---|---|
| Different searches | 12.7 a second, median 1,429 ms, 95th 2,920 ms | 38.4 a second, median 576 ms, 95th 892 ms |
| The same search | 32.8 a second | 780.7 a second (30-second cache) |
| Public song list | 27.6 a second, median 721 ms, 23 KB | 123 a second, median 156 ms, 2.9 KB |
| Jump inside a 183 MB file | about 14 ms for 64 KB | unchanged |

**28 December 2026, after the move to PostgreSQL.** The same songs, words and pages as above (every version found 14,631 songs for one search). The first version was measured again on the same day, because the computer was less busy than before. The site shows round 1, which has the smaller gain in search.

| Test | First version, round 1 / 2 | MongoDB version, round 1 | Live version, round 1 / 2 |
|---|---|---|---|
| Different searches | 28.2 / 20.9 a second, median 711 / 987 ms | 46.1 a second, median 479 ms | 144.2 / 124.9 a second, median 152 / 173 ms |
| The same search | 30.6 / 28.3 a second | 480.2 a second | 616.5 / 524.2 a second |
| Public song list | 42.8 / 35.9 a second, median 453 / 544 ms, 23 KB | 141.5 a second, median 136 ms, 2.9 KB | 157 / 154.1 a second, median 123 / 127 ms, 3 KB |
| Jump inside a 183 MB file, five tries | first 134 / 144 ms, then 4 to 63 ms | first 15 ms, then 4 to 6 ms | first 29 / 27 ms, then 3 to 5 ms |

The site keeps the earlier 14 ms for the jump: the first try is slower than that, the next ones are faster.

**28 December 2026, after search learned parts of words.** The same songs, words and pages, first version and live version in turns. Finding parts of words made different searches slower than in the test above.

| Test | First version, round 1 / 2 | Live version, round 1 / 2 |
|---|---|---|
| Different searches | 28.6 / 27.5 a second, median 717 / 746 ms | 115.9 / 113 a second, median 185 / 198 ms |
| The same search | 34.6 / 32.4 a second | 645.9 / 662 a second |
| Public song list | 44.9 / 44.5 a second, median 445 / 428 ms | 153.5 / 145.7 a second, median 124 / 133 ms |

**29 December 2026, after artists and genres got their own tables.** Same songs, words and pages, live version `a0dbe48`, in turns. The site shows round 1, which has the smaller gain in different searches.

| Test | First version, round 1 / 2 | Live version, round 1 / 2 |
|---|---|---|
| Different searches | 29.1 / 28.3 a second, median 694 / 716 ms | 110.3 / 115.6 a second, median 199 / 186 ms |
| The same search | 38.6 / 37 a second | 668.1 / 615.9 a second |
| Public song list | 44.2 / 44.4 a second, median 456 / 449 ms | 152.9 / 147.8 a second, median 127 / 130 ms |

The first attempt at a faster search ran several queries at once and was slower. It was replaced by one pass over the data.

## Ding database

PostgreSQL 15, 1,000,000 invented posts and 1,000,000 notifications. Median time of the query.

| Query | No indexes | Project indexes |
|---|---|---|
| Feed of people you follow | 136.2 ms | 5.7 ms |
| Posts on a profile | 101.5 ms | 1.57 ms |
| Notifications | 74.7 ms | 1.42 ms |
| Unread count | 74.6 ms | 0.70 ms |

Extra indexes brought profile posts to 1.0 ms and notifications to 0.94 ms. The feed did not change (5.93 ms). The site shows the project's own indexes only.

## SmartQ ranking

10,000 invented students, 1,000,000 answers, 20 connections, 10 seconds.

| Test | Before | After |
|---|---|---|
| Rankings a second | 11.7 | 2,447.9 |
| Median wait | 1,457 ms | 7 ms |
| 97.5th percentile | 2,912 ms | 16 ms |
| One request alone | 101 ms | 2.6 ms |

Most of the gain in a crowd comes from sharing one result for ten seconds. The single request shows the gain from the index and the query.

## From project records

- **Abjad:** one frame of one word, 256.53 to 2.22 ms, and 44.5% less markup, from the project log.
- **BeePlayer:** 132 endpoints mapped, 3,601 requests with 20 simulated users and no failures, 95th percentile 39.7 ms, from the test reports.
- **Qarbla:** 17 tables and 46 access rules, counted after building the database from its files.

## Not measured

- **OmniPOS:** the source code was not on this computer or on GitHub. No numbers are given.
- **Mostafa Nawareg:** the client's own live site. Checked once, nothing changed.
