# "Darboğaz: Bir Sistemi Ne Yavaşlatır, Ne Hızlandırır?" — Araştırma

> **Bu dosya yazıların cevaplarını içerir. Serinin okuruysan açma.** Cevap commit mesajına, PR'a ve sohbete
> yazılmaz.

Kaynak kanıtı, ölçümler ve doğrulama borçları burada durur. Yazı başına tasarım kaydı
[YOL-HARITASI.md](YOL-HARITASI.md)'de, ölçüm ve kaynak kuralları [SOZLESME.md](SOZLESME.md)'dedir. Kayıtla bu dosya
çelişirse bu dosya geçerlidir. Bütün web adreslerine 23 Aralık 2026'da erişildi.

## Kaynak defteri

✓ künyesi (yazar, başlık, yıl, yayın yeri) eşleşti; ○ aday, künyesi de doğrulanmadı. İki durumda da yazıya giren iddia
kaynağın metninden okunur. 172 kaynak: 164 ✓, 8 ○.

| Durum | Anahtar | Yazı | Künye |
|---|---|---|---|
| ✓ | Amdahl1967 | DB-01, DB-13 | Amdahl, G. M. (1967). Validity of the single processor approach to achieving large scale computing capabilities. AFIPS Conference Proceedings 30, s. 483-485. doi:10.1145/1465482.1465560 |
| ✓ | Gustafson1988 | DB-01 | Gustafson, J. (1988). Reevaluating Amdahl's Law. CACM 31. doi:10.1145/42411.42415 |
| ○ | Gregg2013 | DB-02 | Gregg, B. (2013). Thinking Methodically about Performance. CACM / ACM Queue. |
| ✓ | DeanBarroso2013 | DB-03 | Dean, J., Barroso, L. A. (2013). The Tail at Scale. CACM 56(2), 74-80. doi:10.1145/2408776.2408794 |
| ✓ | McSherry2015 | DB-04 | McSherry, F., Isard, M., Murray, D. (2015). Scalability! But at What COST? HotOS. |
| ✓ | Bentley | DB-04 | Bentley, J. (1984). Programming Pearls: The Back of the Envelope. CACM 27(3), 180-184. doi:10.1145/357994.381168 |
| ✓ | Lazowska1984 | DB-04 | Lazowska, E. D., Zahorjan, J., Graham, G. S., Sevcik, K. C. (1984). Quantitative System Performance. Prentice-Hall. |
| ✓ | Mytkowicz2009 | DB-05 | Mytkowicz, T., Diwan, A., Hauswirth, M., Sweeney, P. F. (2009). Producing Wrong Data Without Doing Anything Obviously Wrong! ASPLOS XIV, s. 265-276. doi:10.1145/1508244.1508275 (okundu, yazıda kullanılmadı) |
| ✓ | Georges2007 | DB-05 | Georges, A., Buytaert, D., Eeckhout, L. (2007). Statistically Rigorous Java Performance Evaluation. OOPSLA '07, s. 57-76. doi:10.1145/1297027.1297033 |
| ✓ | Drepper2007 | DB-06, DB-12 | Drepper, U. (2007). What Every Programmer Should Know About Memory. 21 Kasım 2007, §3.3.4 ve §6.4.1. https://people.freebsd.org/~lstewart/articles/cpumemory.pdf |
| ○ | HennessyPattersonCA | DB-06 | Hennessy, J., Patterson, D. Computer Architecture: A Quantitative Approach. Morgan Kaufmann. (metni açılmadı, yazıda kullanılmadı) |
| ✓ | WulfMcKee1995 | DB-07 | Wulf, W. A., McKee, S. A. (1995). Hitting the Memory Wall: Implications of the Obvious. ACM SIGARCH Computer Architecture News 23(1), s. 20-24. doi:10.1145/216585.216588 (okunan metin: Aralık 1994 raporu) |
| ✓ | Denning2005 | DB-07 | Denning, P. J. (2005). The Locality Principle. CACM 48(7), s. 19-24. doi:10.1145/1070838.1070856 |
| ✓ | Burks1946 | DB-07 | Burks, A., Goldstine, H., von Neumann, J. (1946). Preliminary Discussion of the Logical Design of an Electronic Computing Instrument. (okundu, yazıda kullanılmadı) |
| ✓ | Nishtala2013 | DB-08 | Nishtala, R. ve ark. (2013). Scaling Memcache at Facebook. NSDI '13, s. 385-398. https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf |
| ✓ | GrayGraefe1997 | DB-09 | Gray, J., Graefe, G. (1997). The Five-Minute Rule Ten Years Later, and Other Computer Storage Rules of Thumb. SIGMOD Record 26(4), s. 63-68. https://arxiv.org/abs/cs/9809005 (okundu, yazıda kullanılmadı) |
| ✓ | Appuswamy2019 | DB-09 | Appuswamy, R., Graefe, G., Borovica-Gajic, R., Ailamaki, A. (2019). The Five-Minute Rule 30 Years Later and Its Impact on the Storage Hierarchy. CACM 62(11), s. 114-120. doi:10.1145/3318163 (okunan: ders sitesindeki tam PDF kopyası) |
| ○ | GrayPutzolu1987 | DB-09 | Gray, J., Putzolu, F. (1987). The 5 Minute Rule for Trading Memory for Disc Accesses and the 10 Byte Rule for Trading Memory for CPU Time. SIGMOD '87, s. 395-398. doi:10.1145/38713.38755 (okunmadı; yazı 1986 raporuna dayanır) |
| ✓ | Ungar1984 | DB-10 | Ungar, D. (1984). Generation Scavenging: A Non-disruptive High Performance Storage Reclamation Algorithm. SDE 1, s. 157-167. doi:10.1145/800020.808261 |
| ✓ | HertzBerger2005 | DB-10 | Hertz, M., Berger, E. (2005). Quantifying the performance of garbage collection vs. explicit memory management. OOPSLA. doi:10.1145/1094811.1094836 |
| ○ | JonesGC | DB-10 | Jones, R., Hosking, A., Moss, E. The Garbage Collection Handbook. |
| ✓ | Kocher2019 | DB-11 | Kocher, P. ve ark. (2019). Spectre Attacks: Exploiting Speculative Execution. IEEE S&P 2019, s. 1-19. doi:10.1109/SP.2019.00002 |
| ○ | YehPatt1991 | DB-11 | Yeh, T.-Y., Patt, Y. (1991). Two-Level Adaptive Training Branch Prediction. MICRO. (metni açılamadı, yazıda kullanılmadı; yerine YehPatt1992) |
| ✓ | BoloskyScott1993 | DB-12 | Bolosky, W. J., Scott, M. L. (1993). False Sharing and its Effect on Shared Memory Performance. USENIX SEDMS IV, San Diego. https://www.usenix.org/legacy/publications/library/proceedings/sedms4/full_papers/bolosky.txt |
| ✓ | GIB | DB-13 | Gelir İdaresi Başkanlığı. 509 Sıra No.lu Vergi Usul Kanunu Genel Tebliği, güncel metin, V.4 Belge Numarası. https://ebelge.gib.gov.tr/dosyalar/tebligler/Dipnotlu_Guncel_Sekli_ile_509_Sira_No%27lu_VUK_Genel_Tebligi.pdf |
| ✓ | Gunther2008 | DB-14 | Gunther, N. J. (2008). A General Theory of Computational Scalability Based on Rational Functions. arXiv:0808.1431v2. https://arxiv.org/abs/0808.1431 |
| ✓ | DeWitt1992 | DB-15 | DeWitt, D. J., Naughton, J. F., Schneider, D. A., Seshadri, S. (1992). Practical Skew Handling in Parallel Joins. VLDB, s. 27-40. Okunan: Wisconsin Üniversitesi teknik raporu TR1098, s. 1-3, 5 ve 6. https://minds.wisc.edu/items/9e1b846e-6e92-4cc7-b30e-bc6991c31d8a |
| ✓ | DeanGhemawat2004 | DB-15 | Dean, J., Ghemawat, S. (2004). MapReduce: Simplified Data Processing on Large Clusters. OSDI. Bölüm 3.6, 5.3 ve 5.4. https://static.googleusercontent.com/media/research.google.com/en//archive/mapreduce-osdi04.pdf |
| ✓ | Little1961 | DB-16 | Little, J. D. C. (1961). A Proof for the Queuing Formula: L = λW. Operations Research 9(3), 383-387. doi:10.1287/opre.9.3.383 |
| ✓ | Welsh2001 | DB-16 | Welsh, M., Culler, D., Brewer, E. (2001). SEDA: An Architecture for Well-Conditioned, Scalable Internet Services. SOSP, 230-243. doi:10.1145/502034.502057 |
| ○ | Kingman1961 | DB-17 | Kingman, J. F. C. (1961). The single server queue in heavy traffic. Mathematical Proceedings of the Cambridge Philosophical Society 57(4), 902-904. doi:10.1017/S0305004100036094 (künyesi eşleşti, metni açılmadı, yazıda kullanılmadı) |
| ✓ | HarcholBalter2013 | DB-17 | Harchol-Balter, M. (2013). Performance Modeling and Design of Computer Systems. Cambridge. doi:10.1017/CBO9781139226424 |
| ✓ | Mitzenmacher2001 | DB-18 | Mitzenmacher, M. (2001). The power of two choices in randomized load balancing. IEEE TPDS 12(10), s. 1094-1104. doi:10.1109/71.963420 |
| ✓ | Azar1994 | DB-18 | Azar, Y., Broder, A. Z., Karlin, A. R., Upfal, E. (1994). Balanced allocations (extended abstract). STOC '94, s. 593-602. doi:10.1145/195058.195412 (yazarın sitesindeki tam sürüm okundu) |
| ✓ | Mitzenmacher2000 | DB-18 | Mitzenmacher, M. (2000). How useful is old information? IEEE TPDS 11(1), s. 6-20. doi:10.1109/71.824633 |
| ✓ | Bronson2021 | DB-19 | Bronson, N., Aghayev, A., Charapko, A., Zhu, T. (2021). Metastable Failures in Distributed Systems. HotOS '21, s. 221-227. doi:10.1145/3458336.3465286 |
| ✓ | Huang2022 | DB-19 | Huang, L., Magnusson, M., Muralikrishna, A. B., Estyak, S., Isaacs, R., Aghayev, A., Zhu, T., Charapko, A. (2022). Metastable Failures in the Wild. OSDI '22, s. 73-90. https://www.usenix.org/conference/osdi22/presentation/huang-lexiang |
| ✓ | GettysNichols2012 | DB-20 | Gettys, J., Nichols, K. (2011). Bufferbloat: Dark Buffers in the Internet. ACM Queue 9(11), s. 40-54. doi:10.1145/2063166.2071893. Yeniden yayımı: CACM 55(1), s. 57-65 (2012) |
| ✓ | NicholsJacobson2012 | DB-20 | Nichols, K., Jacobson, V. (2012). Controlling Queue Delay. ACM Queue 10(5), s. 20-34. doi:10.1145/2208917.2209336 |
| ✓ | DeWitt1984 | DB-21 | DeWitt, D. J., Katz, R. H., Olken, F., Shapiro, L. D., Stonebraker, M. R., Wood, D. (1984). Implementation Techniques for Main Memory Database Systems. SIGMOD, 1-8. doi:10.1145/602259.602261. Okunan: rapor sürümü UCB/ERL M84/5, https://www2.eecs.berkeley.edu/Pubs/TechRpts/1984/ERL-m-84-5.pdf |
| ✓ | Lampson1983 | DB-21 | Lampson, B. (1983). Hints for Computer System Design. SOSP. doi:10.1145/800217.806614 |
| ✓ | ONeil1996 | DB-22 | O'Neil, P., Cheng, E., Gawlick, D., O'Neil, E. (1996). The Log-Structured Merge-Tree (LSM-Tree). Acta Informatica 33(4), 351-385. doi:10.1007/s002360050048 |
| ✓ | Athanassoulis2016 | DB-22 | Athanassoulis, M. ve ark. (2016). Designing Access Methods: The RUM Conjecture. EDBT. doi:10.5441/002/edbt.2016.42 |
| ✓ | BayerMcCreight1970 | DB-22 | Bayer, R., McCreight, E. (1970). Organization and Maintenance of Large Ordered Indices. Boeing raporu 20. |
| ✓ | MSLastPage | DB-22 | Microsoft Learn (2026). Resolve last-page insert PAGELATCH_EX contention in SQL Server. https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-pagelatch-ex-contention |
| ✓ | Selinger1979 | DB-23, DB-24 | Selinger, P. G., Astrahan, M. M., Chamberlin, D. D., Lorie, R. A., Price, T. G. (1979). Access Path Selection in a Relational Database Management System. SIGMOD '79, s. 23-34. doi:10.1145/582095.582099 (okundu, DB-24'te kullanılmadı) |
| ✓ | Leis2015 | DB-24 | Leis, V. ve ark. (2015). How Good Are Query Optimizers, Really? PVLDB 9(3), s. 204-215. doi:10.14778/2850583.2850594 |
| ✓ | Patterson2004 | DB-25 | Patterson, D. (2004). Why Latency Lags Bandwidth, and What It Means to Computing. HPEC çağrılı konuşması, MIT Lincoln Laboratory. https://archive.ll.mit.edu/HPEC/agendas/proc04/invited/patterson_keynote.pdf (CACM makalesi açılamadı, sunum okundu) |
| ✓ | RFCAg | DB-25 | RFC 9293 (2022, TCP), RFC 8446 (2018, TLS 1.3), RFC 5681 (2009, yavaş başlangıç), RFC 6928 (2013, ilk pencere), RFC 7323 (2014, pencere ölçekleme), RFC 3819 (2004, kayıp tavanı), RFC 9111 (2022, HTTP önbelleği). https://www.rfc-editor.org |
| ○ | GarlandKirk2010 | DB-26 | Garland, M., Kirk, D. (2010). Understanding Throughput-Oriented Architectures. CACM. (metni açılamadı, yazıda kullanılmadı) |
| ✓ | Lee2010 | DB-26 | Lee, V. W., Kim, C., Chhugani, J. ve ark. (2010). Debunking the 100X GPU vs. CPU Myth: An Evaluation of Throughput Computing on CPU and GPU. ISCA '10. doi:10.1145/1815961.1816021 |
| ✓ | Williams2009 | DB-27 | Williams, S., Waterman, A., Patterson, D. (2009). Roofline: An Insightful Visual Performance Model for Multicore Architectures. CACM 52(4), 65-76. doi:10.1145/1498765.1498785. Okunan yazar kopyası: https://www.osti.gov/servlets/purl/1407078 |
| ✓ | Horowitz2014 | DB-28 | Horowitz, M. (2014). Computing's Energy Problem (and What We Can Do About It). ISSCC 2014, 10-14. doi:10.1109/ISSCC.2014.6757323. Şekil 1.1.9'daki değerler okundu. |
| ✓ | Dennard1974 | DB-28 | Dennard, R. H., Gaensslen, F. H., Yu, H.-N., Rideout, V. L., Bassous, E., LeBlanc, A. R. (1974). Design of Ion-Implanted MOSFET's with Very Small Physical Dimensions. IEEE Journal of Solid-State Circuits 9(5), 256-268. doi:10.1109/JSSC.1974.1050511 |
| ✓ | Esmaeilzadeh2011 | DB-28 | Esmaeilzadeh, H. ve ark. (2011). Dark silicon and the end of multicore scaling. ISCA. doi:10.1145/2000064.2000108 |
| ✓ | Jouppi2017 | DB-28, DB-29 | Jouppi, N. P. ve ark. (2017). In-Datacenter Performance Analysis of a Tensor Processing Unit. ISCA '17, 1-12. doi:10.1145/3079856.3080246 |
| ✓ | HennessyPatterson2019 | DB-28 | Hennessy, J., Patterson, D. (2019). A New Golden Age for Computer Architecture. CACM 62. doi:10.1145/3282307 |
| ✓ | Hameed2010 | DB-28 | Hameed, R. ve ark. (2010). Understanding Sources of Inefficiency in General-Purpose Chips. ISCA '10, 37-47. doi:10.1145/1815961.1815968 |
| ✓ | PIM2511 | DB-29 | Lee, I-T. ve ark. (2025). PIM or CXL-PIM? Understanding Architectural Trade-offs Through Large-Scale Benchmarking. arXiv:2511.14400 (ön baskı). |
| ✓ | TomsCXL2026 | DB-29 | Tom's Hardware (15 Aralık 2026). The CXL state of play in 2026. Haber. https://www.tomshardware.com/pc-components/dram/the-cxl-state-of-play-in-2026-ddr4-returns-to-servers-no-certified-switches-yet-and-memory-pooling-limited-to-one-confirmed-deployment |
| ○ | MutluPIM | DB-29 | Mutlu, O. ve ark. A Modern Primer on Processing in Memory. |
| ✓ | Schroeder2006 | DB-05, DB-17 | Schroeder, B., Wierman, A., Harchol-Balter, M. (2006). Open Versus Closed: A Cautionary Tale. NSDI '06, s. 239-252. https://www.usenix.org/conference/nsdi-06/open-versus-closed-cautionary-tale |
| ✓ | TeneWrk2 | DB-05 | Tene, G. wrk2, README. https://github.com/giltene/wrk2 |
| ✓ | Toub2022 | DB-05 | Toub, S. (2022). Performance Improvements in .NET 7, "On-Stack Replacement" bölümü. .NET Blog. https://devblogs.microsoft.com/dotnet/performance_improvements_in_net_7/ |
| ✓ | BenchmarkDotNet2025 | DB-05 | BenchmarkDotNet (2025). Good Practices. Sürüm 0.15.8. https://benchmarkdotnet.org/articles/guides/good-practices.html |
| ✓ | MicrosoftNewid2026 | DB-05 | Microsoft (2026). NEWID (Transact-SQL), "Query random data with the NEWID() function" örneği. https://learn.microsoft.com/en-us/sql/t-sql/functions/newid-transact-sql |
| ✓ | Intel2026 | DB-06, DB-07 | Intel (2026). Intel 64 and IA-32 Architectures Optimization Reference Manual. 248966-051US, Tablo 2-9 ve 4.1. https://cdrdv2.intel.com/v1/dl/getContent/671488 |
| ✓ | LukMowry1996 | DB-06 | Luk, C.-K., Mowry, T. C. (1996). Compiler-Based Prefetching for Recursive Data Structures. ASPLOS VII, s. 222-233. doi:10.1145/248209.237190 |
| ✓ | MicrosoftGC2025 | DB-06 | Microsoft (2025). Fundamentals of garbage collection. https://learn.microsoft.com/dotnet/standard/garbage-collection/fundamentals |
| ✓ | MicrosoftLinkedList2025 | DB-06 | Microsoft (2025). LinkedList<T> Class. https://learn.microsoft.com/dotnet/api/system.collections.generic.linkedlist-1 |
| ✓ | Advantech2023 | DB-07 | Advantech (2023). SQRAM SODIMM DDR5 5600 24GB (SQR-SD5N24G5K6M). Veri sayfası, sürüm 1.0. |
| ✓ | BeckmannWood2003 | DB-07 | Beckmann, B. M., Wood, D. A. (2003). TLC: Transmission Line Caches. MICRO-36, s. 43-54. https://research.cs.wisc.edu/multifacet/papers/micro03_tlc.pdf |
| ✓ | Bilardi2007 | DB-07 | Bilardi, G., Ekanadham, K., Pattnaik, P. (2007). On Approximating the Ideal Random Access Machine by Physical Machines. IBM Araştırma Raporu RC24379. |
| ✓ | Cerebras2024 | DB-07 | Cerebras (2024). Cerebras Systems Unveils World's Fastest AI Chip with Whopping 4 Trillion Transistors. 11 Mart 2024. https://www.cerebras.ai/press-release/cerebras-announces-third-generation-wafer-scale-engine |
| ✓ | Ho2001 | DB-07 | Ho, R., Mai, K. W., Horowitz, M. A. (2001). The Future of Wires. Proceedings of the IEEE 89(4), s. 490-504. doi:10.1109/5.920580 |
| ✓ | Kennedy2026 | DB-07 | Kennedy, P. (2026). SK hynix HBM Packaging at Hot Chips 2026. ServeTheHome, 23 Ağustos 2026. https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/ |
| ✓ | Lie2023 | DB-07 | Lie, S. (2023). Cerebras Architecture Deep Dive. 22 Mayıs 2023. https://www.cerebras.ai/blog/cerebras-architecture-deep-dive-first-look-inside-the-hw-sw-co-design-for-deep-learning |
| ✓ | Moore2022 | DB-07 | Moore, S. K. (2022). 3 Ways 3D Chip Tech Is Upending Computing. IEEE Spectrum. https://spectrum.ieee.org/amd-3d-stacking-intel-graphcore |
| ✓ | Moore2024 | DB-07 | Moore, S. K. (2024). TSMC Lifts the Curtain on Nanosheet Transistors. IEEE Spectrum. https://spectrum.ieee.org/tsmc-n2 |
| ✓ | TechInsightsDDR5 | DB-07 | TechInsights. Industry-leading DDR5 Technology. https://www.techinsights.com/blog/industry-leading-ddr5-technology |
| ✓ | Ulrich2016 | DB-08 | Ulrich, M. (2016). Addressing Cascading Failures. Site Reliability Engineering, bölüm 22. O'Reilly. https://sre.google/sre-book/addressing-cascading-failures/ |
| ✓ | MicrosoftMemoryCache2026 | DB-08 | Microsoft (2026). Cache in-memory in ASP.NET Core. https://learn.microsoft.com/aspnet/core/performance/caching/memory |
| ✓ | MicrosoftHybridCache2026 | DB-08 | Microsoft (2026). HybridCache library in ASP.NET Core. https://learn.microsoft.com/aspnet/core/performance/caching/hybrid |
| ✓ | MicrosoftQueryStats2026 | DB-08 | Microsoft (2026). sys.dm_exec_query_stats. https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-views/sys-dm-exec-query-stats-transact-sql |
| ✓ | MicrosoftPerfCounters2026 | DB-08 | Microsoft (2026). sys.dm_os_performance_counters. https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-views/sys-dm-os-performance-counters-transact-sql (24 Aralık 2026'da sayfadan okundu) |
| ✓ | RedisInfo2026 | DB-08 | Redis (2026). INFO. https://redis.io/docs/latest/commands/info/ (24 Aralık 2026'da sayfadan okundu) |
| ✓ | Yang2020 | DB-08 | Yang, J., Yue, Y., Rashmi, K. V. (2020). A large scale analysis of hundreds of in-memory cache clusters at Twitter. OSDI '20, s. 191-208. https://www.usenix.org/system/files/osdi20-yang.pdf (okundu, yazıda kullanılmadı) |
| ✓ | GrayPutzolu1986 | DB-09 | Gray, J., Putzolu, F. (1986). The 5 Minute Rule for Trading Memory for Disc Accesses and the 5 Byte Rule for Trading Memory for CPU Time. Tandem Computers, Teknik Rapor 86.1. https://dsf.berkeley.edu/cs286/papers/fiveminute-tr1986.pdf |
| ✓ | AWSEC2Fiyat2026 | DB-09 | AWS (2026). Amazon EC2 On-Demand Pricing. us-east-1, 24 Aralık 2026 fiyat verisi. https://aws.amazon.com/ec2/pricing/on-demand/ |
| ✓ | AWSEBSFiyat2026 | DB-09 | AWS (2026). Amazon EBS pricing. 24 Aralık 2026 fiyat verisi. https://aws.amazon.com/ebs/pricing/ |
| ✓ | AWSEBSBelge2026 | DB-09 | AWS (2026). Amazon EBS User Guide: General Purpose SSD volumes; I/O characteristics. https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html, https://docs.aws.amazon.com/ebs/latest/userguide/ebs-io-characteristics.html |
| ✓ | AWSEBSOptimized2026 | DB-09 | AWS (2026). Amazon EBS-optimized instance types. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html |
| ✓ | AWSS3Fiyat2026 | DB-09 | AWS (2026). Amazon S3 pricing. us-east-1, 14 Aralık 2026 tarihli fiyat dosyası. https://aws.amazon.com/s3/pricing/ |
| ✓ | MicrosoftPages2026 | DB-09 | Microsoft (2026). Pages and extents architecture guide. https://learn.microsoft.com/sql/relational-databases/pages-and-extents-architecture-guide |
| ✓ | MicrosoftFileStats2026 | DB-09 | Microsoft (2026). sys.dm_io_virtual_file_stats. https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-objects/sys-dm-io-virtual-file-stats-transact-sql |
| ✓ | Wilson1992 | DB-10 | Wilson, P. R. (1992). Uniprocessor Garbage Collection Techniques. IWMM 92, LNCS, s. 1-42. doi:10.1007/BFb0017182 (okunan, genişletilmiş metin) |
| ✓ | Cai2022 | DB-10 | Cai, Z., Blackburn, S. M., Bond, M. D., Maas, M. (2022). Distilling the Real Cost of Production Garbage Collectors. ISPASS 2022, s. 46-57. doi:10.1109/ISPASS55109.2022.00005 |
| ✓ | MicrosoftGCFundamentals2026 | DB-10 | Microsoft (2026). Fundamentals of garbage collection. https://learn.microsoft.com/dotnet/standard/garbage-collection/fundamentals |
| ✓ | MicrosoftBackgroundGC2026 | DB-10 | Microsoft (2026). Background garbage collection. https://learn.microsoft.com/dotnet/standard/garbage-collection/background-gc |
| ✓ | MicrosoftGCConfig2026 | DB-10 | Microsoft (2026). Runtime configuration options for garbage collection. https://learn.microsoft.com/dotnet/core/runtime-config/garbage-collector |
| ✓ | MicrosoftCSharpVariables2026 | DB-10 | Microsoft (2026). C# language specification: Variables, 9.6. https://learn.microsoft.com/dotnet/csharp/language-reference/language-specification/variables |
| ✓ | CPythonGC2026 | DB-10 | Python Software Foundation (2026). CPython InternalDocs: Garbage collector design. https://github.com/python/cpython/blob/main/InternalDocs/garbage_collector.md |
| ✓ | YehPatt1992 | DB-11 | Yeh, T.-Y., Patt, Y. N. (1992). Alternative Implementations of Two-Level Adaptive Branch Prediction. ISCA '92, s. 124-134. doi:10.1145/139669.139709 |
| ✓ | Fog2026 | DB-11 | Fog, A. (2026). The Microarchitecture of Intel, AMD, and VIA CPUs. Bölüm 12.4. Güncelleme: 23 Mayıs 2026. https://www.agner.org/optimize/microarchitecture.pdf |
| ✓ | DotnetIfConversion2026 | DB-11 | dotnet/runtime (2026). ifconversion.cpp, release/10.0. https://github.com/dotnet/runtime/blob/release/10.0/src/coreclr/jit/ifconversion.cpp |
| ✓ | GCCOptimize | DB-11 | GCC. Options That Control Optimization, -fif-conversion. Erişim: 24 Aralık 2026. https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html |
| ✓ | IntelSDM2026 | DB-12 | Intel (2026). Intel 64 and IA-32 Architectures Software Developer's Manual, Cilt 3A. 253668-093US, Eylül 2026, §11.2.3. |
| ✓ | DotnetPadding2025 | DB-12 | .NET (2025). dotnet/runtime v10.0.0, Padding.cs. https://github.com/dotnet/runtime/blob/v10.0.0/src/libraries/System.Private.CoreLib/src/Internal/Padding.cs |
| ✓ | DotnetCounter2025 | DB-12 | .NET (2025). dotnet/runtime v10.0.0, CounterAggregator.cs. https://github.com/dotnet/runtime/blob/v10.0.0/src/libraries/System.Diagnostics.DiagnosticSource/src/System/Diagnostics/Metrics/CounterAggregator.cs (okundu, yazıda kullanılmadı) |
| ✓ | LinuxFalseSharing | DB-12 | Linux çekirdeği belgeleri. False Sharing. Erişim 24 Aralık 2026. https://docs.kernel.org/kernel-hacking/false-sharing.html (okundu, yazıda kullanılmadı) |
| ✓ | VUK231 | DB-13 | 213 sayılı Vergi Usul Kanunu, m. 231/1. https://www.mevzuat.gov.tr/MevzuatMetin/1.4.213.pdf |
| ✓ | MicrosoftLocking2026 | DB-13 | Microsoft (2026). Transaction locking and row versioning guide. 9 Kasım 2026. https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide |
| ✓ | MicrosoftOptimizedLocking2026 | DB-13 | Microsoft (2026). Optimized locking. 21 Ekim 2026. https://learn.microsoft.com/en-us/sql/relational-databases/performance/optimized-locking |
| ✓ | MicrosoftDurability2022 | DB-13 | Microsoft (2022). Control transaction durability. 11 Kasım 2022. https://learn.microsoft.com/en-us/sql/relational-databases/logs/control-transaction-durability |
| ✓ | MicrosoftSequence2025 | DB-13 | Microsoft (2025). CREATE SEQUENCE. 26 Eylül 2025. https://learn.microsoft.com/en-us/sql/t-sql/statements/create-sequence-transact-sql |
| ✓ | MicrosoftIdentity2025 | DB-13 | Microsoft (2025). IDENTITY (Property). 30 Ekim 2025. https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql-identity-property |
| ✓ | BoydWickizer2012 | DB-14 | Boyd-Wickizer, S., Kaashoek, M. F., Morris, R., Zeldovich, N. (2012). Non-scalable locks are dangerous. Linux Symposium, Ottawa, s. 2-3. https://people.csail.mit.edu/nickolai/papers/boyd-wickizer-locks.pdf (yayın yeri metinde geçmiyor, atıflardan alındı) |
| ✓ | DeWittGray1992 | DB-15 | DeWitt, D. J., Gray, J. (1992). Parallel Database Systems: The Future of High Performance Database Systems. CACM 35(6), 85-98. https://pages.cs.wisc.edu/~dewitt/includes/paralleldb/cacm.pdf |
| ✓ | AWSWriteSharding | DB-15 | Amazon Web Services. Using write sharding to distribute workloads evenly in your DynamoDB table. DynamoDB belgesi. Erişim: 24 Aralık 2026. https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html |
| ✓ | MSPartition | DB-15 | Microsoft. Partitioned tables and indexes. SQL Server belgesi. Erişim: 24 Aralık 2026. https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes |
| ✓ | MSThreadPool2022 | DB-16 | Microsoft (2022). Debug ThreadPool starvation. 19 Nisan 2022. https://learn.microsoft.com/en-us/dotnet/core/diagnostics/debug-threadpool-starvation |
| ✓ | MSAspNetBest2025 | DB-16 | Microsoft (2025). ASP.NET Core best practices. 29 Aralık 2025. https://learn.microsoft.com/en-us/aspnet/core/fundamentals/best-practices |
| ✓ | MSSqlClientPool2026 | DB-16 | Microsoft (2026). SQL Server connection pooling with Microsoft.Data.SqlClient. 19 Ekim 2026. https://learn.microsoft.com/en-us/sql/connect/ado-net/sql-server-connection-pooling |
| ✓ | HarcholBalter2024 | DB-17 | Harchol-Balter, M. (2024). Introduction to Probability for Computing. Cambridge University Press, s. 241, 516. https://www.cs.cmu.edu/~harchol/Probability/book.html |
| ✓ | WhittYou2019 | DB-17 | Whitt, W., You, W. (2019). The advantage of indices of dispersion in queueing approximations. Operations Research Letters 47, 99-104. doi:10.1016/j.orl.2019.01.001 |
| ✓ | Scully2020 | DB-17 | Scully, Z., Harchol-Balter, M., Scheller-Wolf, A. (2020). Simple Near-Optimal Scheduling for the M/G/1. arXiv:1907.10792v3, s. 25. https://arxiv.org/abs/1907.10792 |
| ✓ | Technion2005 | DB-17 | Technion (2005). Multi-Server Queues. Service Engineering ders notu, s. 21, 24. https://serveng.technion.ac.il/files/Lectures/MultiServer.pdf |
| ✓ | YARP2025 | DB-18 | Microsoft (2025). YARP Load Balancing. 6 Şubat 2025. https://learn.microsoft.com/aspnet/core/fundamentals/servers/yarp/load-balancing; kod: YARP 2.3.0, https://github.com/dotnet/yarp/tree/v2.3.0 |
| ✓ | NginxUpstream | DB-18 | nginx. Module ngx_http_upstream_module. Erişim 24 Aralık 2026. https://nginx.org/en/docs/http/ngx_http_upstream_module.html |
| ✓ | ForeroCuervo2016 | DB-19 | Forero Cuervo, A. (2016). Handling Overload. Site Reliability Engineering, 21. bölüm. O'Reilly. https://sre.google/sre-book/handling-overload/ (yıl sayfadan doğrulanmadı) |
| ✓ | MSHttpResilience2026 | DB-19 | Microsoft (2026). Build resilient HTTP apps: Key development patterns. 24 Şubat 2026. https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience |
| ✓ | MSRateLimit2026 | DB-19 | Microsoft (2026). Rate limiting middleware in ASP.NET Core. 27 Ekim 2026. https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit |
| ✓ | MSHttpContext2025 | DB-19 | Microsoft (2025). Use HttpContext in ASP.NET Core. 9 Temmuz 2025. https://learn.microsoft.com/en-us/aspnet/core/fundamentals/use-http-context |
| ✓ | Yanacek | DB-20 | Yanacek, D. Avoiding insurmountable queue backlogs. Amazon Builders' Library. https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs |
| ✓ | RabbitMQMaxLength | DB-20 | RabbitMQ. Queue Length Limit, sürüm 4.4. Erişim 24 Aralık 2026. https://www.rabbitmq.com/docs/maxlength |
| ✓ | MSServiceBus2026 | DB-20 | Microsoft (2026). Azure Service Bus quotas and limits. Erişim 24 Aralık 2026. https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quotas |
| ✓ | MSChannels2026 | DB-20 | Microsoft (2026). Channels, .NET belgeleri. Erişim 24 Aralık 2026. https://learn.microsoft.com/en-us/dotnet/core/extensions/channels |
| ✓ | MSTransactionLog2025 | DB-21 | Microsoft (2025). SQL Server Transaction Log Architecture and Management Guide. 28 Ağustos 2025. https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-log-architecture-and-management-guide |
| ✓ | MSImplicitTransactions2025 | DB-21 | Microsoft (2025). SET IMPLICIT_TRANSACTIONS. 26 Kasım 2025. https://learn.microsoft.com/en-us/sql/t-sql/statements/set-implicit-transactions-transact-sql |
| ✓ | MSEFTransactions2026 | DB-21 | Microsoft (2026). EF Core: Using Transactions. 19 Ağustos 2026. https://learn.microsoft.com/en-us/ef/core/saving/transactions |
| ✓ | MSEFUpdating2020 | DB-21 | Microsoft (2020). EF Core: Efficient Updating. 1 Aralık 2020. https://learn.microsoft.com/en-us/ef/core/performance/efficient-updating |
| ✓ | RFC9562 | DB-22 | Davis, K., Peabody, B., Leach, P. (2024). Universally Unique IDentifiers (UUIDs). RFC 9562. https://www.rfc-editor.org/rfc/rfc9562 |
| ✓ | MSNewSequentialId | DB-22 | Microsoft Learn (2026). NEWSEQUENTIALID (Transact-SQL). https://learn.microsoft.com/en-us/sql/t-sql/functions/newsequentialid-transact-sql |
| ✓ | MSFillFactor2026 | DB-22 | Microsoft Learn (2026). Specify Fill Factor for an Index. https://learn.microsoft.com/en-us/sql/relational-databases/indexes/specify-fill-factor-for-an-index |
| ✓ | MicrosoftIndexGuide2026 | DB-22, DB-23 | Microsoft (2026). Index architecture and design guide. 3 Aralık 2026. https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide |
| ✓ | MSGuidCompare2026 | DB-22 | Microsoft Learn (2026). Comparing GUID and uniqueidentifier values. https://learn.microsoft.com/en-us/sql/connect/ado-net/sql/compare-guid-uniqueidentifier-values |
| ✓ | MSEFGeneratedValues2025 | DB-22 | Microsoft Learn (2025). Generated Values, EF Core. https://learn.microsoft.com/en-us/ef/core/modeling/generated-properties |
| ✓ | RocksDBOverview2023 | DB-22 | RocksDB (2023). RocksDB Overview, proje wikisi. https://github.com/facebook/rocksdb/wiki/RocksDB-Overview |
| ✓ | Tripp2009 | DB-23 | Tripp, K. L. (2009). The Tipping Point Query Answers. SQLskills, 7 Haziran 2009. Uzman yazısı. https://www.sqlskills.com/blogs/kimberly/the-tipping-point-query-answers/ |
| ✓ | MicrosoftShowplan2026 | DB-23 | Microsoft (2026). Logical and physical showplan operator reference. 19 Ekim 2026. https://learn.microsoft.com/en-us/sql/relational-databases/showplan-logical-and-physical-operators-reference |
| ✓ | MicrosoftQueryProcessing2026 | DB-23, DB-24 | Microsoft (2026). Query processing architecture guide. https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide |
| ✓ | MicrosoftReadingPages2026 | DB-23 | Microsoft (2026). Read data pages in the Database Engine. 19 Ekim 2026. https://learn.microsoft.com/en-us/sql/relational-databases/reading-pages |
| ✓ | MicrosoftEfCoreQuerying2026 | DB-23 | Microsoft (2026). Efficient querying. EF Core belgeleri, 2 Aralık 2026. https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying |
| ✓ | MicrosoftRecompile2026 | DB-24 | Microsoft (2026). Recompile a stored procedure. 30 Eylül 2026. https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/recompile-a-stored-procedure |
| ✓ | MicrosoftPSP2026 | DB-24 | Microsoft (2026). Parameter Sensitive Plan optimization. 26 Ekim 2026. https://learn.microsoft.com/en-us/sql/relational-databases/performance/parameter-sensitive-plan-optimization |
| ✓ | MicrosoftQueryHints2025 | DB-24 | Microsoft (2025). Query hints (Transact-SQL). 3 Ekim 2025. https://learn.microsoft.com/en-us/sql/t-sql/queries/hints-transact-sql-query |
| ✓ | MicrosoftStatistics2026 | DB-24 | Microsoft (2026). Statistics. 7 Aralık 2026. https://learn.microsoft.com/en-us/sql/relational-databases/statistics/statistics |
| ✓ | Singla2015 | DB-25 | Singla, A., Chandrasekaran, B., Godfrey, P. B., Maggs, B. (2015). Towards a Speed of Light Internet. arXiv:1505.03449 |
| ✓ | Meenan2016 | DB-25 | Meenan, P. (2016). Testing with Realistic Networking Conditions. Performance Calendar. https://calendar.perfplanet.com/2016/testing-with-realistic-networking-conditions/ |
| ✓ | MicrosoftHttpClient2026 | DB-25 | Microsoft (2026). Guidelines for using HttpClient. Erişim: 24 Aralık 2026. https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines |
| ✓ | RFC5246 | DB-25 | RFC 5246 (2008). The Transport Layer Security (TLS) Protocol Version 1.2. https://www.rfc-editor.org/rfc/rfc5246.html (TLS 1.2'nin tur sayısı ayrıca .NET 10 denemesinde görüldü) |
| ✓ | LinuxIpSysctl | DB-25 | Linux çekirdeği. IP Sysctl, tcp_slow_start_after_idle. Erişim: 24 Aralık 2026. https://docs.kernel.org/networking/ip-sysctl.html |
| ✓ | NVIDIABestPractices2026 | DB-26 | NVIDIA (2026). CUDA C++ Best Practices Guide, sürüm 13.5. 3 Aralık 2026. https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/ |
| ✓ | NVIDIAProgrammingGuide2026 | DB-26 | NVIDIA (2026). CUDA Programming Guide, "Advanced Kernel Programming". 31 Ekim 2026. https://docs.nvidia.com/cuda/cuda-programming-guide/03-advanced/advanced-kernel-programming.html |
| ✓ | GreggHazelwood2011 | DB-26 | Gregg, C., Hazelwood, K. (2011). Where is the Data? Why You Cannot Debate CPU vs. GPU Performance Without the Answer. ISPASS. doi:10.1109/ISPASS.2011.5762730 (okundu, yazıda kullanılmadı) |
| ✓ | Gregg2017 | DB-27 | Gregg, B. (2017). CPU Utilization is Wrong. 9 Mayıs 2017. https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html |
| ✓ | Hameed2011 | DB-28 | Hameed, R. ve ark. (2011). Understanding Sources of Inefficiency in General-Purpose Chips. CACM 54(10), 85-93. doi:10.1145/2001269.2001291 |
| ✓ | Jouppi2021 | DB-28 | Jouppi, N. P. ve ark. (2021). Ten Lessons From Three Generations Shaped Google's TPUv4i. ISCA 2021, 1-14. doi:10.1109/ISCA52012.2021.00010 |
| ✓ | PIMDAL2025 | DB-29 | Frouzakis, M., Gómez-Luna, J., Oliveira, G. F., Sadrosadati, M., Mutlu, O. (2025). PIMDAL: Mitigating the Memory Bottleneck in Data Analytics using a Real Processing-in-Memory System. arXiv:2504.01948 (ön baskı). |
| ✓ | Vistara2026 | DB-29 | Gholkar, N. ve ark. (2026). Vistara: Making CXL Real. Full Path from ASIC Design and OS Support to Hyperscale Deployment. ISCA 2026, 703-717. doi:10.1109/isca66397.2026.00061. Üreticinin kendi ölçümü. |
| ✓ | PrIM2021 | DB-29 | Gómez-Luna, J., El Hajj, I., Fernandez, I., Giannoula, C., Oliveira, G. F., Mutlu, O. (2021). Benchmarking a New Paradigm: An Experimental Analysis of a Real Processing-in-Memory Architecture. arXiv:2105.03814 (ön baskı). |
| ✓ | MSQueryStats2026 | DB-29 | Microsoft (2026). sys.dm_exec_query_stats (Transact-SQL). Microsoft Learn, 9 Kasım 2026. https://learn.microsoft.com/en-us/sql/relational-databases/system-dynamic-management-views/sys-dm-exec-query-stats-transact-sql |

İlk beş yazı için kaynaklar okununca tablodaki durum şöyle değişti:

- **Okundu:** Amdahl1967, Gustafson1988, DeanBarroso2013, McSherry2015.
- **Aday değil artık, künyesi eşleşti ve okundu:** Mytkowicz2009 (s. 265-276, doi:10.1145/1508244.1508275) ve Georges2007
  (s. 57-76, doi:10.1145/1297027.1297033).
- **İkiye ayrıldı:** Bentley. İddialar 1984 yazısına bağlanır: "Programming pearls: The back of the envelope", CACM 27(3),
  180-184, doi:10.1145/357994.381168. Kitabın 2000 baskısının 7. bölümü (s. 67-76) ikinci künyedir; kitabın kendisi görülmedi.
- **Künyesi doğru, metni açılamadı:** Gregg2013 (CACM 56(2), doi:10.1145/2408776.2408791). Yerine aynı yazarın açık
  sayfası kullanılır: [Off-CPU Analysis](https://www.brendangregg.com/offcpuanalysis.html).

## Açılış iddialarının ilk denemeleri

Ortam (23 Aralık 2026): iki sanal çekirdekli bulut makinesi (Intel Xeon, 2,3 GHz), Linux; gcc 13.3, OpenJDK 21, SQLite 3.55, PostgreSQL 16.16, Python 3. Bu sayılar açılış iddialarının yönünü doğrular. Yazıya girecek ölçümü kendi ortamında yeniden yap; aynı çıkması beklenmez.

| Yazı | Deneme | Sonuç |
|---|---|---|
| DB-06 | 10 milyon tamsayı toplamı, gcc -O2 | Dizi 0,59 ns/öğe; ardışık ayrılmış liste 6,35 ns; dağınık liste 157 ns (266 kat). 1.000 öğede dağınık liste 5 kat |
| DB-10 | Java, tek iş parçacıklı toplayıcı | Tam toplama: canlı 100 bin nesnede 58 ms, 1 milyonda 92 ms, 5 milyonda 211 ms. Yığın 1 GB'tan 2 GB'a: genç toplama 16'dan 8'e. Çöp 16 kat: 172 ve 170 ms |
| DB-11 | 32.768 öğe, 5.000 tur | Dallanan kod: karışık 0,515 s, sıralı 0,048 s. gcc -O2: 0,041 ve 0,040 s |
| DB-12 | İki iş parçacığı, 2 × 50 milyon atomik artırım | Aynı satır 1,98-2,09 s, ayrı satır 0,24 s; tek iş parçacığı 50 milyon için 0,24 s |
| DB-13 | PostgreSQL, 8 ms tutulan sayaç satırı, 1-16 istemci | Kilitli sayaç 103,5-105,4 işlem/s; dizi nesnesi 107'den 1.719'a; sekiz serili sayaç 16 istemcide 655 |
| DB-18 | Benzetim, 2.000 ve 20 tekrar | n=1.000: rastgele 5,52, iki aday 3,01. n=1 milyon: 8,75 ve 4,00 (en yüklü sunucu, ortalama) |
| DB-19 | Kuyruk benzetimi: kapasite 1.000, dalga 1.500, olağan 800, zaman aşımı 1 s, 3 yeniden deneme | Sınırsız kuyrukta dalga bitince faydalı iş 0'da kaldı. Yeniden deneme olmadan yaklaşık 12,5 dakikada toparlandı. 500'lük kuyrukla dalgada 1.000/s, hemen toparlanma |
| DB-21 | 200 baytlık kayıt, her yığında bir fsync | Yığın 1: 9.857; 10: 71.826; 100: 468.217; 1.000: 1.521.562 kayıt/s |
| DB-22 | SQLite, 2 milyon satır, 20 MB önbellek | Artan anahtar 801-828 bin satır/s; rastgele anahtar 314 binden 125 bine |
| DB-23 | SQLite, 1 milyon satır, 25.766 sayfa | 20 MB önbellekte %2,5: indeks 37, tarama 47 ms; %5: 74 ve 49 ms; %20: 292 ve 52 ms. Kapsayan indeks %5: 1 ms |

## Yayına hazırlık ölçümlerinin ortamı

DB-01, DB-02, DB-03, DB-04 ve DB-05 denemeleri 23 ve 24 Aralık 2026'da tek bir geliştirici dizüstünde yapıldı: Intel Core i7-11800H
(8 çekirdek, 16 mantıksal işlemci), 31,7 GB bellek, Windows 11. Veriler kurgusaldır. Makinede aynı anda başka işler de
çalıştı; işlemci yükü ölçümün yanında yazılıdır. Yazı bu bilgiyi Kaynakça'nın son maddesinde bir kez verir.

| Yazı | Sürümler |
|---|---|
| DB-01 | .NET 10.0.13, EF Core 10.0.9, SQL Server 2025 LocalDB CU3 (17.0.4025.3), Edge 159 (başsız) |
| DB-02 | .NET 10.0.13, EF Core 10.0.16, Microsoft.Data.SqlClient 6.1.8, Dapper 2.1.100, SQL Server 2025 LocalDB (17.0.4025.3) |
| DB-03 | .NET 10.0.13. Yüzdelik denemesi: SQL Server 2022 Express (16.0.1000.6) ve 2025 LocalDB (17.0.4025.3) |
| DB-04 | .NET 10.0.13. Bağlantı havuzu denemesi: Microsoft.Data.SqlClient 6.1.8, SQL Server 2025 LocalDB (17.0.4025.3) |
| DB-05 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, x64, Release |
| DB-06 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, x64, Release |
| DB-07 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, x64, Release |
| DB-08 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, HybridCache 10.11, EF Core 10.0.16, SQL Server 2025 LocalDB (17.0.4025.3) |
| DB-09 | .NET SDK 10.0.402, SQL Server 2025 LocalDB (17.0.4025.3); fiyatlar AWS us-east-1, Aralık 2026 |
| DB-10 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, iş istasyonu toplayıcısı; arka plan toplama, onu sınayan deneme dışında kapalı |
| DB-11 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, x64, Release |
| DB-12 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, x64, Release |
| DB-13 | .NET 10.0.13, Microsoft.Data.SqlClient 7.1.2, SQL Server 2025 LocalDB (17.0.4025.3, Express); numara alma sırası için EF Core 10.0.0 |
| DB-14 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, Release |
| DB-15 | .NET 10.0.13, Release; SQL Server 2025 LocalDB (17.0.4025.3), uyumluluk düzeyi 170; dağıtım benzetimi Python |
| DB-16 | .NET 10.0.13, Microsoft.Data.SqlClient 6.1.8, SQL Server 2025 Express LocalDB (17.0.4025.3) |
| DB-17 | .NET SDK 10.0.402, çalışma zamanı 10.0.13 |
| DB-18 | .NET SDK 10.0.402, çalışma zamanı 10.0.13; Python 3.14.7. Yalnız tohumu sabit benzetim, süre ölçümü yok |
| DB-19 | .NET SDK 10.0.402, çalışma zamanı 10.0.13 |
| DB-20 | .NET SDK 10.0.402, çalışma zamanı 10.0.13 |
| DB-21 | .NET 10.0.13, Microsoft.Data.SqlClient 7.1.2, SQL Server 2025 LocalDB CU3 (17.0.4025.3), SIMPLE kurtarma |
| DB-22 | .NET 10.0.13 (SDK 10.0.402), Microsoft.Data.SqlClient 6.1.8, Microsoft.EntityFrameworkCore 10.0.16, SQL Server 2025 LocalDB (17.0.4025.3), FULL kurtarma |
| DB-23 | SQL Server 2025 Express LocalDB (17.0.4025.3), `MAXDOP 1`; EF Core 10.0.16 (yalnız sayfa sayısı ve plan) |
| DB-24 | SQL Server 2025 Express LocalDB (17.0.4025.3), uyumluluk düzeyi 170 |
| DB-25 | .NET SDK 10.0.402, curl 8.21.0 (Schannel) |
| DB-26 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, ILGPU 1.5.3; NVIDIA RTX 3050 Laptop (sürücü 512.89) |
| DB-27 | .NET SDK 10.0.402, x64, Release |
| DB-28 | .NET SDK 10.0.402, çalışma zamanı 10.0.13, x64, Release (yalnız makine kodu dökümü) |
| DB-29 | SQL Server 2025 LocalDB (17.0.4025.3), Python 3.14.7, Windows 11 (26200), Intel Core i7-11800H; .NET kullanılmadı |

Komut sütunundaki adlar deneme programlarının seçenekleridir; programlar depoda değildir. Sayılar, aksi yazmıyorsa
ortancadır.

## DB-01: bulgular

**Fikir:** Bir parçayı hızlandırmanın kazancını o parçanın toplam süredeki payı sınırlar; işler üst üste biniyorsa sayılan pay kritik yoldaki paydır.\
**Geçersiz kılan:** Parça kritik yolun üstünde değilse ya da değişiklikten sonra kalan işler (iş boyu, öteki süreler) aynı kalmıyorsa hesap geçmez.

Kaydın cevabı ayakta. 53 iddia denetlendi: 33'ü ayakta, 15'i düzeltildi, 5'i düştü.

**Açılışın taşıması gereken koşullar:** işler sırayla çalışır; sorgu açılışta bir kez çalışır; öteki işlerin süresi değişmez;
süreler aynı açılışların ortalamasıdır. Örnek dağılım: yetki 200, sorgu 300, stok 450, kargo 1.000, çizim 50 ms.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Ekran 1.850 ms'de açılır; sorgu hiç çalışmasa 1.700 ms'nin altına inmez, en çok yaklaşık 1,18 kat hızlanır | Hesap ve ölçüm | Yukarıdaki dört koşul. Kesin oran 1,1765 |
| Payı f olan parça S kat hızlanırsa bütün 1/((1−f)+f/S) kat hızlanır; sınır 1/(1−f) | [Hill ve Marty 2008](https://research.cs.wisc.edu/multifacet/papers/ieeecomputer08_amdahl_multicore.pdf), s. 34 | Pay, değişiklikten önceki süreden okunur; kalan iş sabittir |
| Amdahl 1967'de paralel işlemciler için konuştu, denklem yazmadı | [Amdahl 1967, 2007 basımı](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/Conc/Amdahl-04785615.pdf), s. 19 ve editör notu | |
| Sınır, iş boyu sabitken geçerlidir | [Gustafson 1988](http://www.johngustafson.net/pubs/pub13/amdahl.htm), itiraz bölümü | İtirazı formüle değil, varsayımadır |
| Kritik yol, birbirini bekleyen işlerin en uzun zinciridir | [Yang ve Miller 1988](https://ftp1.cs.wisc.edu/par-distr-sys/papers/CritPath-ICDCS1988.pdf), s. 367; [Zhang ve ark. 2022](https://www.usenix.org/conference/atc22/presentation/zhang-zhizhou), s. 656 | Süreye eşit olması için her iş, önündekiler biter bitmez başlayabilmeli |
| Tarayıcı önbelleği nesne yüklemelerinin %65'ini, kritik yoldakilerin %20'sini kaldırdı | [Wang ve ark. 2013](https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/wang_xiao), s. 481 | En çok ziyaret edilen 200 siteden 150 sayfa, hemen yeniden açılış. Aynı paragraf, sayfaların yarısında sürenin %40'tan çok kısaldığını da yazar |
| Profilin %0,15 pay verdiği üç işlev değişince süre %25,6 kısaldı (yaklaşık 1,34 kat) | [Curtsinger ve Berger 2015](https://arxiv.org/abs/1608.03676), s. 9 | SQLite, yazma ağırlıklı yapay yük. Makalenin "speedup"ı sürenin kısalma oranıdır |
| EF Core'un `Executed DbCommand` süresi satırların okunmasını kapsamaz | [EF Core kaynak kodu](https://github.com/dotnet/efcore/blob/v11.0.1/src/EFCore.Relational/Storage/RelationalCommand.cs), satır 664-745 | EF Core 10.0.9'da denendi. `EnableRetryOnFailure` açıksa ikinci günlük satırı da eksik kalır; kronometre kullan |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| "Amdahl yasasının genel hâli" | Hill ve Marty'ye bağlandı | 1967 metninde genel biçim yok |
| Gece işinde çalışma sayısı kararı döndürür | Kararı döndüren, sorgunun o işteki payıdır | Çağrı sayısı kazanılan dakikayı büyütür, katı değil |
| Yerel oranı bütüne taşımak "yaygın yanılgı" | "Bu tahmine düşmek kolaydır" | Yazılımcılarla yapılmış ölçüm bulunmadı |
| "Emek en kolay hızlanan yere gider" | Kaynaksız yazılır | Knuth 1974 (s. 268) daha dar konuşur |
| Kargoyu 1,18 kat hızlandırmak yeter | Düştü | Sayı, sorunun sınırıyla rastlantıyla aynı |
| Sunucu yanıtını bekleme süresi, sunucuya gidip gelme örnekleri | Düştü | Doğru, ama sonraki yazının cevabını verir |
| Genel formülü Hennessy ve Patterson'a, "kritik yol" terimini 1959'a bağlamak | Düştü | Metinleri okunamadı |

**Kendin dene:** ekranın beş parçası tarayıcıdan okunmaz; istek tarayıcıda bulunur, parçalar sunucuda kronometreyle
ölçülür. Uygulama açıldıktan sonraki ilk ölçüm atılır. Parçaların toplamı ekrandan büyükse işler üst üste biniyordur.

**Ölçümler.** Yetki, stok ve kargonun süresi sabitlendi; sorgu ile indeks gerçekti (1,3 milyon satır).

| Düzen ve koşu | Sorgu | Ekran: önce, indeksli, sorgusuz |
|---|---|---|
| Sıralı, `gercek 7`, yük %77 (yazıda bu kullanılır) | 299'dan 147 ms'ye | 2.018, 1.865, 1.718 ms |
| Sıralı, `gercek 9`, yük %39 | 231'den 64 ms'ye | 1.931, 1.754, 1.699 ms |
| Sıralı, `gercek 9`, yük %100 | 355'ten 172 ms'ye | 2.079, 1.894, 1.722 ms |
| Sorgu ve stok ile kargo aynı anda, `ustuste 9`, yük %62 | gerçek sorgu | 1.248, 1.246, 1.244 ms |
| Aynı düzen, `ustuste 7`, yük %96 | gerçek sorgu | 1.267, 1.261, 1.268 ms |

Gece işi (15 kayıt, 7 tekrar): sorgunun payı %95,7 iken 5.393'ten 2.705 ms'ye, pay %94,3 iken 4.039'dan 2.167 ms'ye indi.
Kuralın geçmediği koşul da ölçüldü: 16 kişi aynı anda açıp tek veritabanı bağlantısını paylaşınca ekran yaklaşık 1,96 kat
hızlandı. Hesap, ekranı tek kişinin açtığını varsayar. Yük %100 iken (`kontrollu 9`) 150 ms'lik kısalma ortancada 87 ms
göründü; yazıdaki "tek koşuyla karar verme" uyarısı buna dayanır.

**Doğrulanamadı:** EF Core 11, .NET 11, Firefox ve Safari çalıştırılmadı. Amdahl, Gustafson ile Yang ve Miller yayıncının
sayfasından değil, yazıda adı geçen açık kopyalardan okundu.

## DB-02: bulgular

**Fikir:** Art arda yürüyen işlerde süre iş ile beklemenin toplamıdır; küçük sorgularda beklemeyi gidiş dönüş sayısı ile bir gidiş dönüşün ortalama süresinin çarpımı belirler, daha hızlı işlemci yalnız işi kısaltır.\
**Geçersiz kılan:** Yanıt büyükse, bir sorgu kilit ya da disk bekliyorsa, sorgu ağırsa ya da veritabanı uygulamayla aynı süreçteyse çarpım süreyi belirlemez.

Aritmetik doğru, sonuç hesapla ve ölçümle tutuyor. İlk turda 26 iddia: 15'i doğrulandı, 9'u düzeltildi, 2'si düştü. Bağımsız
denetim, denemelerle birlikte 61 bulguya baktı: 42'si ayakta, 14'ü düzeltildi, 5'i düştü.

**Açılışın taşıması gereken koşullar:** diskten okuma sıfırdır; sayfayı tek kullanıcı açar; veritabanı başka bir erişilebilirlik
alanındadır; sorgular art arda gider, yanıtlar küçüktür. Bunlar yazılmazsa boş işlemci ağ ile diski ayırmaz.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 430 × 2 ms + 40 ms = 900 ms | Hesap; ölçüm aşağıda | 2 ms, üretimdeki gidiş dönüşün yereldekinden fazlasıdır |
| Beklemeyi gidiş dönüş sayısı ile süresinin çarpımı belirler | [PostgreSQL, Pipeline Mode](https://www.postgresql.org/docs/current/libpq-pipeline-mode.html), 32.5.3 | Belgenin örneği: 100 deyim, 300 ms, yalnız ağda 30 saniye |
| Gidiş dönüş 2 ms olabilir | [Azure erişilebilirlik alanları](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview), "Inter-zone networking" | Hedeflenen üst sınırdır, ölçüm değil. Aynı veri merkezi için kaynaklar 0,5 ms yazar |
| Bir sayfa yüzlerce gidiş dönüş yapabilir (59 ile 1.705 arası) | [Cheung ve ark. 2014](https://people.csail.mit.edu/akcheung/papers/sigmod14.pdf), §6.1 | Hibernate kullanan iki açık kaynak uygulama |
| Üst hizmet katmanına geçmek çok sık veri isteyen uygulamayı kurtarmaz | [Azure SQL başarım kılavuzu](https://learn.microsoft.com/en-us/azure/azure-sql/database/performance-guidance), "Chatty applications" | |
| Aynı süreçteki veritabanında çok sorgu zararsızdır | [SQLite, Many Small Queries](https://sqlite.org/np1queryprob.html), §3-4 | Sorgunun kendisi ağır değilse |
| Kartezyen çoğalma, aynı düzeydeki koleksiyonlarda doğar | [EF Core, Single vs. Split Queries](https://learn.microsoft.com/en-us/ef/core/querying/single-split-queries), "Cartesian explosion" | 10 ve 10 kayıt 100 satır eder |
| Bölünmüş sorgu ek gidiş dönüş getirir, sorgular arasında tutarlılık sözü vermez | Aynı sayfa, "Characteristics of split queries" | EF Core |
| Gidiş dönüşü sayan değer `ServerRoundtrips`'tir | [Provider statistics](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql/provider-statistics-sql-server), "Statistical values available" | EF Core'un sorgu sayacı bölünmüş sorguyu bir sayar; denendi |
| Gidiş dönüşün tanımı | [RFC 2681](https://www.rfc-editor.org/rfc/rfc2681.html), §2.4 | Sorgunun gidiş dönüşü sürücü ve sunucu işini de içerir |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Çarpan "mesafe" | Gidiş dönüşün ortalama süresi | Araya giren ağ geçidi de süreyi uzatır; ortancayla çarpmak eksik söyler |
| Yerelde 40 ms | Örnek sayı olarak yazılır | Sakin makinede yalın sürücüyle 28, EF Core ile 62 ms ölçüldü; 40 ms'yi söyleyen kaynak yok |
| "İşlemci %3'ü geçmiyor" | Yanına sayfanın harcadığı işlemci süresi yazılır | Yüzde makinenin kalabalık olmadığını gösterir, sayfanın hesap yapmadığını göstermez |
| Aynı makinede çok çağrı zararsızdır | Zararı küçüktür | Birkaç yüz sorgu taşınır, on bin sorgu saniyeler sürer |
| Bölünmüş sorgu kazanır | Satır çoğalması ek gidiş dönüşlerden pahalıysa | Küçük koleksiyonda tek sorgu daha hızlı |
| Seçenek ikidir | Üçüncü yol: tek gidişte birden çok sonuç kümesi | [SqlDataReader, NextResult](https://learn.microsoft.com/en-us/sql/connect/ado-net/retrieve-data-by-datareader); EF Core bölünmüş sorguda bunu yapmaz |
| Google Cloud'da aynı bölge 1 ms'nin altında | Düştü | Belgenin bugünkü hâlinde sayı yok |
| `ASYNC_NETWORK_IO` bu kaybı gösterir | Düştü | O tür, istemcinin gelen veriyi işlemesini bekler |

| Beklemeyi iki sayı belirler | Küçük sorgular art arda giderken | Tek gidiş dönüşlük 10,7 MB'lık yanıt 857 ms, tek bir kilit 910 ms sürdü |
| Koleksiyonlar küçükse tek sorgu kazanır | Satır çoğalması açısından doğru, plan ayrıca ölçülür | Siparişler sayfasında tek sorgu, hareket tablosunun 150.150 satırını okuyan bir plan yüzünden 40 ms sürdü, bölünmüş sorgu 14 ms |

**Ölçümler.** 2 ms'lik uzaklık gerçek ağ değil, uygulama ile veritabanı arasına konan yerel bir bekleme katmanıdır; yazıda
"üretimde ölçtük" denmez.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 430 sorgu, yalın sürücü | `Sayfa.exe d16`, 9, %5-16 | Aynı makine 28,0 ms (27,2'si işlemcide); 2 ms uzakta 884,5 ms (hesap 879) |
| 430 sorgu, EF Core | aynı koşu | 62,3 ve 934,0 ms (hesap 913) |
| 429 sorgu tek komutta | `bagimsiz.exe toplu`, 11, %14 | Tek tek 922,3 ms; tek komutta 10,7 ms, 2 gidiş dönüş |
| İki öneri | `Sayfa.exe d4`, 11, %23 | 927 ms; gidiş dönüş 1 ms olunca 511, 3 sorguyla 15 ms |
| Aynı liste, 2 ms uzakta | `Sayfa.exe d6`, 9, %63 | Tek tek 930; tek sorgu 40; bölünmüş 14; dört sonuç kümesi 8; üç sorgu sırayla 15, aynı anda 7 ms |
| Müşteri kartı, 2 ms uzakta | `Sayfa.exe d7`, 9, %48 | 10'ar kayıtta tek sorgu 3, bölünmüş 6 ms; 100'er kayıtta 83 ve 8 ms. Başabaş 20-28 kayıt (altı koşu) |
| Aynı süreçte SQLite, 430 sorgu | `Sayfa.exe d8`, 7, %31 | Yalın sürücüyle 10, EF Core ile 37 ms |
| Aynı makine, 10.320 sorgu | aynı koşu | 1.002 ve 2.081 ms |
| İndekssiz 430 sorgu | `bagimsiz.exe indekssiz`, 5, %44 | SQL Server'da 8,9 s, SQLite'ta 8,0 s |
| Hesabın sapması | 22 karşılaştırma | Sakin makinede en çok %7, dolu makinede en çok %17; ölçüm hesaptan uzun |

**Doğrulanamadı:** gerçek ağ, şifreli bağlantı, gerçek üretim sunucusu ve çekirdeği iki kat hızlı işlemci (880 ms yalnız
hesaptır). Gregg'in 2013 makalesinin tam metnine ulaşılamadı; yazı ondan iddia taşımaz.

## DB-03: bulgular

**Fikir:** Birçok çağrıyı aynı anda gönderip hepsini bekleyen sayfa en son biten çağrı kadar sürer; süreler toplanmaz ama yavaş bir çağrıya rastlama olasılığı çağrı sayısıyla büyür, bu yüzden sayfanın süresini çağrının ortalaması belirlemez.\
**Geçersiz kılan:** Servisler aynı kaynağı bekleyip birlikte yavaşlıyorsa yavaş çağrılar aynı açılışta toplanır ve sayfanın ortalaması tek çağrının ortalamasına iner; ayrıca yavaş çağrının eklediği süre ya da çağrı sayısı küçükse önce tipik süreyi kısaltmak kazandırır.

Kaydın sayıları doğru, açılışı eksikti. İlk turda 37 iddia: 29'u doğrulandı, 6'sı düzeltildi, 2'si düştü. Bağımsız denetim,
denemelerle birlikte 84 bulguya baktı: 60'ı ayakta, 20'si düzeltildi, 4'ü düştü.

**Açılışın taşıması gereken koşullar:** servisler birbirinden bağımsız yavaşlar; sayfa yirmi cevabın hepsini bekler; sayfanın
kendi işi ihmal edilecek kadar kısadır; soru "ortalama" sözcüğünü korur.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Sayfanın ortalaması 444 ms (444,186) | Hesap; 400.000 sayfalık benzetim 443,79 ms verdi | Yukarıdaki koşullar. Hiçbir sayfa 444 ms'de açılmaz: %81,8'i 80 ms, %18,2'si 2.080 ms sürer |
| Yirmi çağrıda %18,2, yüz çağrıda %63,4 olasılıkla en az biri yavaştır | Hesap; [Dean ve Barroso 2013](https://www.barroso.org/publications/TheTailAtScale.pdf), s. 76 | Bağımsızlık. Makaledeki %63 varsayımsal örnektir, ölçüm değil |
| Ölçülmüş karşılık: tek yaprağın ortancası 1 ms, hepsinin bitmesinin ortancası 40 ms; 99. yüzdelikler 10 ve 140 ms | Aynı makale, Tablo 1, s. 76-77 | Gerçek bir Google hizmeti; yaprak sayısı verilmez |
| Yedek istek 99,9. yüzdeliği 1.800 ms'den 74 ms'ye indirdi, istekleri %2 artırdı | Aynı makale, s. 77 | BigTable, 100 sunucudan 1.000 değer, yedek 10 ms sonra, salt okuma |
| Sıralı çağrılarda ortalamalar toplanır; bağımsızlık gerekmez | [Grinstead ve Snell](https://math.dartmouth.edu/~prob/prob/prob.pdf), Teorem 6.2, s. 231-232 | |
| Ortalama ile ortanca eşit sayılamaz | [Google SRE kitabı, 4. bölüm](https://sre.google/sre-book/service-level-objectives/) | |
| Yüzdeliğin tanımı | [RFC 2330](https://www.rfc-editor.org/rfc/rfc2330.txt), §11.3 | Araçlar ara değeri farklı hesaplar |
| Yedek istek, iki kez çalışması zararsız çağrılar içindir | [gRPC yeniden denemeler](https://learn.microsoft.com/en-us/aspnet/core/grpc/retries) | |
| .NET'in standart yedek istek işleyicisi varsayılan olarak 2 saniye bekler, bu örnekte kazandırmaz | [HTTP dayanıklılığı](https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience) | Belgeden ve kaynak koddan okundu, paketle denenmedi |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Açılıştaki bilgi cevabı belirler | Bağımsızlık koşulu eklendi | Yavaşlıklar hep birlikte gelirse 100 ms, hiç çakışmazsa 480 ms |
| Sıralı düzende ortalama iş görür | Yalnız ortalama süre için | Kaç sayfanın geciktiğini söylemez |
| Kuyruk kesilir | Süre sınırı keser, bedeli eksik sayfadır; yedek istek kısaltır | 200 ms sınırda sayfaların %18,2'si eksik; 150 ms eşikli yedekle ortalama 111 ms, sayfaların %0,2'si yine 2.080 ms |
| "Kendin dene": ortalama ve 99. yüzdelik | Ortanca ve 90. yüzdelik de çizilir | 99. yüzdelik iki çağrıda 2.080 ms'ye çıkıp düz gider |
| "Kuyruk gecikmesi" | İlk geçişte bekleme sırasından ayrılır | Türkçe ağ derslerinde sırada bekleme süresinin adı |
| "Birkaç servisin 99. yüzdeliği sayfanın ortancası olur" | 69 çağrı gerekir | Hesap: ln 0,5 / ln 0,99 |
| Ortalaması 1 ms olan sunucuların %1'i 1.000 ms'yi aşar | Düştü | Olanaksız: ortalama en az 10 ms olurdu |
| Ortanca web sayfasının istek sayısından kuyruk çıkarımı | Düştü | Tarayıcı istekleri ne bağımsız ne de hep beklenir |
| Sayfayı en yavaş çağrı bitirir | En son biten çağrı bitirir | Çağrılar aynı anda yola çıkmıyorsa ikisi ayrılır: tarayıcı HTTP/1.1 ile aynı adrese altı bağlantı açar, 80 ms'lik yirmi çağrı 338 ms sürdü |
| Paralelde yavaş payı azaltmak öne geçer | Ek büyük ve çağrı çoksa | Yirmi çağrıda ek yaklaşık 460 ms'yi, 2.000 ms'lik ekte çağrı sayısı beşi bulmalı |
| Süre sınırının bedeli beşte birdir | Yalnız iki değerli örnekte | Tek çağrıların q kadarı sınırı aşıyorsa sayfaların 1 − (1 − q)^20 kadarı eksik açılır |

**Karar tablosu (hesap).** Tipik süre yarıya inerse sıralı düzen %40, paralel düzen %9 kazanır. Yavaş çağrı payı yarıya
inerse sıralı %10, paralel %39 kazanır. Yavaş çağrının eki 2.000 ms'de sabit tutuldu. Yavaşlıklar hep birlikte gelirse sayfa
100 ms'dir; o durumda tipik süreyi yarıya indirmek 60, yavaş payı yarıya indirmek 90 ms verir.

**Ölçümler.** Yirmi ayrı süreçte yirmi küçük HTTP servisi, 127.0.0.1 üzerinde; iki süreyi ve %1'i biz koyduk, her servis yavaş
kalıp kalmayacağına istek geldiğinde kendi karar verdi (`YirmiSurec`, yük %88).

| Deneme | Sayfa | Ortalama |
|---|---|---|
| Açılış sorusu (yazıda bu kullanılır) | 20.000 | 452 ± 11 ms, hesap 444. 200 ile 2.000 ms arasında biten sayfa yok |
| Aynı düzen, ikinci koşu | 6.000 | 429 ± 19 ms |
| Tipik süre yarıya; yavaş pay yarıya | 6.000 | 409 ± 20 ve 273 ± 15 ms (hesap 404 ve 271) |
| Ek 200 ms: bugün, tipik yarıya, pay yarıya | 6.000 | 122, 80 ve 103 ms |
| Üç çağrı: bugün, tipik yarıya, pay yarıya | 12.000 | 140, 98 ve 110 ms |
| Sıralı yirmi çağrı | 3.000 | 2.025 ± 32 ms |
| 150 ms sonra yedek istek (tek süreçli düzen) | 1.750 | 438'den 112 ms'ye, istek sayısı %1 arttı |

SQL Server'da 99'u 80, biri 2.080 ms olan yüz ölçümde `PERCENTILE_DISC` 80, `PERCENTILE_CONT` 100 verdi: 99. yüzdelik tanımı
söylenmeden yazılmaz.

**Doğrulanamadı:** gerçek ağ ve ayrı makineler. Google'ın ölçümleri yalnız makalenin metninden okundu.

## DB-04: bulgular

**Fikir:** Yazılmamış bir sistemin ihtiyacı, kayıtların geliş hızı ile bir kaydın harcadığı kaynağın çarpımından bulunur; kaba öngörüyle karar verilip verilemeyeceğini de sonucun makinenin tavanına uzaklığı söyler.\
**Geçersiz kılan:** Birim maliyet yükle ya da kayıt sayısıyla büyüyorsa çarpım iyimser kalır: tavana yakın makinede aynı kayıt pahalanır, listesi büyüyen işte kayıt başına iş artar; kayıtlar sırayla işlenecekse makine eklemek hızı artırmaz.

Aritmetik doğru, açılışı eksikti. İlk turda 40 iddia: 32'si doğrulandı, 5'i düzeltildi, 3'ü düştü. Bağımsız denetim, denemelerle
birlikte 100 bulguya baktı: 68'i ayakta, 27'si düzeltildi, 5'i düştü.

**Açılışın taşıması gereken koşullar:** 2 ms ekibin öngördüğü ortalama işlemci süresidir, ölçüm ve bekleme değildir; kayıtlar güne
aşağı yukarı eşit yayılır ve birbirini beklemez; makineler sekiz çekirdeklidir; yalnız gelen kaydı işlemek sorulur, eski kaydı
saklamak ve yedeklilik gündemde değildir.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Saniyede 116 kayıt, 0,23 MB/s, bir çekirdeğin zamanının %23'ü | Hesap | 1 KB = 1.000 bayt. İki 0,23'ün aynı çıkması rastlantıdır; bir cümleyle açıkla |
| Hız ile birim maliyetin çarpımı kullanımı verir, dağılım varsayımı istemez | [Denning ve Buzen 1978](https://www.cs.ucf.edu/courses/cop6614/fall2004/p225-denning.pdf), s. 228; [Lazowska ve ark. 1984](https://homes.cs.washington.edu/~lazowska/qsp/), s. 42 | Gözlem süresinde tamamlanan işler sayılır |
| Fark yüz kat ise girdinin kaba olması kararı değiştirmez | [Bentley 1984](https://homes.cs.washington.edu/~reges/ballparking/bentley.pdf), s. 181 | Girdide %20-50 yanılma için |
| Birim maliyeti yanlış yerden almak bir dakika sanılan işi 14 saat yaptı | Aynı yazı, s. 181-182 | Yanılan çarpım değil, çarpılan sayıdır |
| Aynı yöntem, saniyede 500.000 istekte 1.563 makine verir | [Site Reliability Workbook, 12. bölüm](https://sre.google/workbook/non-abstract-design/), "One Machine" | Örnekteki sayılar varsayım |
| Küme, tek iş parçacığından kendiliğinden hızlı değildir | [McSherry ve ark. 2015](https://www.usenix.org/system/files/conference/hotos15/hotos15-paper-mcsherry.pdf), s. 1-2, Tablo 1-2 | Çizge algoritmaları. s. 5: yüksek bedelin iyi nedenleri olabilir |
| Tepe yük ortalamanın 2-10 katıdır | [Armbrust ve ark. 2009](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2009/EECS-2009-28.pdf), s. 10 | 2009, kaynaksız gözlem; bugünün ölçümü diye yazılmaz |
| Bekleyebilen işi kaydırmak işlemci kullanımındaki tepe/dip oranını 1,4'e indirdi (gelen yükte 4,3) | [Sahraei ve ark. 2023](https://tangchq74.github.io/XFaaS-SOSP23-Final.pdf), s. 1-2 ve 10 | Oran tepe/diptir, tepe/ortalama değil |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| "Bir dizüstü yeter" | Yalnız işlemci ve ağ kapasitesi için | Kesintisizlik, biriken veri ve disk ayrı sorudur |
| Bir saatlik pencere ile yirmi katlık tepe iki ayrı koşul | Tek değişken | Günü bir saate sıkıştırmak 24 katlık tepe demektir |
| Bu pencere makine sayısını değiştirir | Sekiz çekirdekli makinede değiştirir: iki makine ya da iki saat | Kâğıtta 5,6 çekirdek, makinenin %70'i; ölçülen hız aynı makinenin tavanının onda dokuzu |
| 2 ms her yükte 2 ms'dir | Düştü | Aynı kayıt pencerenin hızında 4 ms, tavanda 5 ms'ye yakın sürdü |
| Dış çağrıda aynı anda bekleyecek kayda 116 sınırı konur | 116 ortalamadır, sınır üstünde olmalı | Sınır 116 iken kayıt ortalama 6 saniye bekledi (benzetim) |
| Saniyelik dış çağrı işlemciyi doldurur | Eşzamanlılığı değiştirir | Ortalama 116 kayıt aynı anda bekler |
| McSherry2015 bu işin dizüstüne sığdığını gösterir | Düştü, yazı ondan söz etmez | Orada kenar başına iş 10 ns dolayında, burada 2 ms |
| Meta'da tepe, ortalamanın 4,3 katı | Düştü | Oran tepe/dip |
| Stack Overflow tek web sunucusunda çalışıyor | Düştü | 2016'da 11 web sunucusu vardı |

**Kararı döndüren koşullar:** kayıtların bir saate sıkışması ve bekleyememesi; kayıt başına çok daha ağır iş (parola özetiyle
pencerede 181 çekirdek); arızada durmama isteği (hacim değil arıza belirler); sıra zorunluluğu (tek sıra saniyede 500 kayıt);
kayıt sayısıyla büyüyen iş. İlk turdaki yarım saat, 97 ms ve 484 milyon eşikleri boş makinenin birim maliyetiyle bulunmuştu,
yazıya girmedi.

**Ölçümler.** Kayıt, boş makinede 2 ms işlemci isteyecek biçimde ayarlandı; sınanan bu sayı değil, çarpmadır. "İkinci düzen",
denetimin deneyden parça almayan kendi programıdır.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Günün hızı | `calistir.ps1 -Yalniz d2`, 7 × 8 s, %4 | 0,250 çekirdek (0,244-0,258); hesap 0,23 |
| Günün hızı, yarı dolu makine | Yineleme %57; ikinci düzen %47 | İkisinde de 0,42 mantıksal işlemci, geride kayıt yok |
| Dizüstünün tavanı | `-Yalniz d6`, 4 × 60 s | 3.070-3.197 kayıt/s; ikinci düzende 2.947 (7 × 1 s) |
| Pencerenin hızı | `-Yalniz d4`, 7 × 2,5 s | 2.769 kayıt/s bitti, kayıt başına 4,0 ms |
| Pencerenin hızı, başka programlar çalışırken | `Denet akis 24 16 120 ikili`, 1 × 120 s | Gelen 2.774, biten 2.325 kayıt/s; sonda 53.995 kayıt geride |
| JSON ayrıştıran, 2 ms'ye ayarlı iş | `Denet doluluk`, 16 iş parçacığı, paylaşılan makine | 1.286 kayıt/s (428-1.663), kâğıttaki tavanın üçte biri |
| 1 saniyelik yerel dış servis | 4 s, 463 kayıt | Tek tek işleyen 3 kayıt bitirdi; `async` hâlinde aynı anda 116 |
| Bağlantıyı çağrı boyunca açık tutmak | Havuz üst sınırı 100 | 99,1 ve 98,9 kayıt/s |
| ASP.NET Core Identity parola özeti | `-Yalniz d12`, 7, %18 | 65 ms, tek iş parçacığı |

**Doğrulanamadı:** bir saatlik tam koşu, sunucu işlemcisi, gerçek dış servis ve kümenin kendisi. Bütün oranlar tek bir dizüstünden.

## DB-05: bulgular

**Fikir:** Bir ölçüm, hesabı ancak hesabın anlattığı işi yaptıysa sınar; on kat hızlı çıkan sayı başka bir işin doğru süresi olabilir.\
**Geçersiz kılan:** Bütün kayıtlar aynı boydaysa tek kayıt yeter; toplamı birkaç seyrek ve çok ağır kayıt taşıyorsa rastgele 200 gerçek kayıt da yanıltır.

İlk turda 23 iddia: 16'sı doğrulandı, 5'i düzeltildi, 2'si düştü. Bağımsız denetim 38 bulguya baktı: 31'i ayakta, 6'sı düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Sistematik hatayı istatistik gidermez, deneyi yapan denetler | [Georges ve ark. 2007](https://doi.org/10.1145/1297027.1297033), s. 61 | Yanlış her turda aynıysa |
| Kullanılmayan sonucu derleyici silebilir | [BenchmarkDotNet, Good Practices](https://benchmarkdotnet.org/articles/guides/good-practices.html) | "Siler" değil "silebilir" |
| .NET yöntemi ilk çağrıda derler, sık çağrılanı arka planda hızlandırır; kısa ömürlü araçta açılış da ölçülür | [Toub 2022](https://devblogs.microsoft.com/dotnet/performance_improvements_in_net_7/), "On-Stack Replacement" | Uzun işte ısınma dışarıda kalır |
| Yanıtı bekleyen yük aracı duruşu kaydına almaz | [wrk2](https://github.com/giltene/wrk2), README; [Schroeder ve ark. 2006](https://www.usenix.org/legacy/event/nsdi06/tech/full_papers/schroeder/schroeder.pdf), s. 239 | İstekler birbirini beklemeden geliyorsa |
| Bir saniyelik duruşta 99. yüzdelik 920 ms ya da 2 ms | Hesap | 8 s, 10 ms'de bir istek |
| 200 kaydın ortalaması %17 sapabilir | Hesap: 2 × 1,22 / √200 | 1,22 uydurma faturalardan |
| 200 kayıt, binde birlik ağır kaydı %82 olasılıkla kaçırır | Hesap: 0,999^200 | Rastgele seçim |
| On paralel servis 136 ms; yarım saatlik pencere 8,3 çekirdek, sınır 4,8 ms | Hesap | Servisler bağımsız; kayıt 5 ms |
| `ORDER BY NEWID()` rastgele satır seçer | [NEWID](https://learn.microsoft.com/en-us/sql/t-sql/functions/newid-transact-sql) | Bütün tabloyu okur |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| "Hesap mı yanlış, ölçüm mü?" | Soru değişti | Üçüncü olasılığı, ikisinin de doğru olmasını dışlıyordu |
| Aynı kayıt hep önbellektedir | Yazıya girmedi | Bu işte ölçülemedi; sıradaki yazının cevabını açar |
| İlk turlar hızlı sonucu açıklar | Düştü | Isınma süreyi uzatır |
| On kat farkta kaba ölçüm yeter | Yerini kararın döndüğü sınır aldı | Ölçümün özenini fark değil, sınıra uzaklık belirler |
| Kısa ömürlü araçta derlenen `Regex` seçimi döner | Düştü | Bütün süreçte fark 1,02 kat |
| Ölçüm yanlılığı %10'luk iyileşmeyi gizler (Mytkowicz2009) | Yazıya girmedi | İki sürümü karşılaştırmak bu yazının sorusu değil |

**Ölçümler.** Faturalar uydurmadır; süreler ortancadır, BenchmarkDotNet satırı ortalamadır.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Aynı üç kalemlik fatura, 500 farklı fatura | `Olcum.exe d1`, 11, %18 | 0,255 ve 2,40 ms; kâğıtta 0,24 ve 1,87 |
| Mesafe, sonuç kullanılan ve atılan | `d3c`, 11, %12 | 19,1 ve 0,25 ns |
| Yeni süreçte ilk on fatura, oturmuş hâl | `d5`, 11 süreç, %36 | 4,7 ve 0,28 ms |
| 2.000 faturanın süre dağılımı | `d2`, 3, %20 | Standart sapma / ortalama 1,22 |
| LINQ dizisi okunmadan, okunarak | `d6`, 9, %28 | 0,014 ve 3,05 ms |
| 16 iş parçacığı, geçen süre / kayıt | `d6`, 9, %28 | 0,58 ms; tek iş parçacığında 3,06 |
| Bir saniyelik duruş, iki istemci | `d10`, 7 × 8 s, %38 | 99. yüzdelik 926 ve 2,2 ms |
| Dört biçim: toplam; faizli tutar | `dotnet run -c Release`, 1 koşu, dolu makine | 140 / 105 / 374 / 320 ns; 0,06 / 34 / 0,38 / 36 ns |

**Doğrulanamadı:** bir milyon tur koşulmadı, en uzunu 100.000 turdu. BenchmarkDotNet sakin makinede, denemeler .NET 11, Linux ve Arm'da çalıştırılmadı. Yarım saatlik süre ve açılış okurla sınanmadı.

## DB-06: bulgular

**Fikir:** Büyük veriyi hafif bir işle gezen döngünün süresini işlem sayısından çok, ana belleğe yapılan seferlerin kaçının art arda beklendiği belirler.\
**Geçersiz kılan:** Veri çekirdeğin en yakın önbelleğine sığıyorsa sefer yapılmaz; öğe başına iş 10 mikrosaniye ve üstündeyse bekleme %1'de kalır.

Bağımsız denetim 24 bulguya baktı: 11'i ayakta, 13'ü düzeltildi, düşen yok.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Bellek 64 baytlık satırlarla taşınır; bir satır 16 `int` | [Intel 2026](https://cdrdv2.intel.com/v1/dl/getContent/671488), 3.6.5 | x86 |
| Sıralı erişimde sonraki satırlar önceden istenir | Intel, 3.6.5; [Drepper 2007](https://www.akkadia.org/drepper/cpumemory.pdf), 3.3.2 | Düzenli adres |
| Dağınık listede güvenilir ön getirme olmaz | Drepper, 3.3.2 | Rastgele dağılım |
| Sonraki adres, şimdiki düğüm okunmadan bilinmez | [Luk ve Mowry 1996](https://doi.org/10.1145/248209.237190), 2. bölüm; Intel, 12.1.3 | Adresler başka yerde tutulmuyor |
| Adresler hazırsa seferler üst üste biner | Intel, 11.5.4; ölçüm | Büyük veri |
| Art arda oluşturulan nesneler yan yana durur | [Microsoft, GC](https://learn.microsoft.com/dotnet/standard/garbage-collection/fundamentals) | Yeni kurulmuş liste |
| Düğüm eldeyken ekleme birkaç adres değiştirir | [Microsoft, LinkedList](https://learn.microsoft.com/dotnet/api/system.collections.generic.linkedlist-1) | Düğümü arama hariç |
| 6,75 ve 100,5 ns: 15 kat; ön getirmeyle 0,5 ns: 201 kat | Hesap | Sefer 100 ns, toplama 0,5 ns varsayım |
| Raporun kazancını 1.500 dolayında ortaya ekleme siler; yan yana düğümlerde 45 | Hesap, ölçülen sürelerle | 10 milyon öğe, düğüm elde |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| 266 kat | 299 (238-372), yazıda "yüzlerce kat" | Eski sayı gcc'nin ve başka makinenin |
| 1.000 öğede 5 kat | 4 kat | .NET ile yeniden ölçüldü |
| Önbelleğe sığınca fark küçülür | Koşul, en yakın önbellek | 24 MB'a sığan 20.000 düğümde 22 kat |
| Öğeler büyükse liste kazanabilir | Düğümün elde olması, sıranın korunması ve ekleme sayısı belirler | Sınıf öğeler dizide 8 baytlık adrestir |
| HennessyPattersonCA | Çıktı | Metni açılmadı |

**Ölçümler.** Süreler ortancadır. İlk üç satır üçer süreçte koştu.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 10 milyon öğe: dizi, yan yana liste, dağınık liste, adresi dizide | `olcum.exe buyuk 10000000 7`, 21 tur, %3-18 | 0,48 / 4,6 / 140 / 12 ns |
| 1.000 öğe: dizi, dağınık liste | `kucuk 1000 15`, 45 tur, %4-38 | 0,31 / 1,26 ns |
| Ortaya ekleme: `List<int>`, eldeki düğüm, yürüyerek | `ekle 10000000 7`, 21 tur, %3-26 | 0,9 ms / 38 ns / 23 ms |
| Rastgele seçilen eldeki düğüme ekleme | Karşı deneme, dolu makine | 399 ns |
| 20.000 düğüm, dağınık | `kucuk 20000 9`, 9 tur, %85 | 14 ns; dizinin 22 katı (16-34) |
| 100.000 düğüm, karışık | `kendin-dene.cs 100000`, dolu makine | 14-23 ns |

**Doğrulanamadı:** yalın bellek gecikmesi ve adres çevirisinin payı ayrılmadı; 100 ns varsayımdır. Haftalarca değişmiş gerçek bir listenin ne kadar dağıldığı bilinmiyor, tam karıştırma üst uçtur. Yürüyerek ekleme yalnız yan yana duran listede ölçüldü. 20.000 öğe sakin makinede, hiçbir deneme ARM'da koşulmadı.

## DB-07: bulgular

**Fikir:** Aynı hücreden yapılan bellek büyüdükçe yanıtı gecikir, çünkü seçilecek göz ve en uzak göze olan yol artar; para bu yolu kısaltmadığı için sık dokunulan küçük ve yakın bir belleğe konur.\
**Geçersiz kılan:** Okumalar verinin her yerine eşit dağılıyorsa öndeki küçük bellek bir şey kazandırmaz; veri bir kez sırayla taranıyorsa ya da iş çekirdeklere bölünebiliyorsa kurala gerek kalmaz.

Bağımsız denetim 30 bulguya baktı: 15'i ayakta, 13'ü düzeltildi, 2'si düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 48 KB 5, 512 KB 13 çevrim | [Intel 2026](https://cdrdv2.intel.com/v1/dl/getContent/671488), Tablo 2-9 | Ice Lake Client |
| 32 KB'tan 3 çevrimde yanıt | Intel, 4.1 | Crestmont, adres önceki okumadan |
| 38 Mbit/mm²; 1 TB 46 cm kenarlı kare | [Moore 2024](https://spectrum.ieee.org/tsmc-n2); hesap | Konuşmacı beyanı |
| Telde 55-80 ps/mm | [Ho ve ark. 2001](https://doi.org/10.1109/5.920580) | 2001 öngörüsü |
| 5 çevrimin alanına 0,6-1,2 GB sığar | Hesap | Tek levha; seçme, okuma bedava |
| Işığa yaklaşan hatlar geniş ve kalın | [Beckmann ve Wood 2003](https://research.cs.wisc.edu/multifacet/papers/micro03_tlc.pdf) | Benzetim |
| DRAM altı kat sık; 16 + 16 ns | [TechInsights](https://www.techinsights.com/blog/industry-leading-ddr5-technology); Advantech veri sayfası | DDR5-5600 |
| Sabit sürede erişilen, sınırsız büyüyen bellek kurulamaz | Bilardi ve ark. 2007, özet | En küçük boy, en yüksek hız |
| Yığma önbelleği üçe katladı, 4 çevrim ekledi | [Moore 2022](https://spectrum.ieee.org/amd-3d-stacking-intel-graphcore) | Üretici beyanı |
| Programlar verinin küçük bölümünde kalır | [Denning 2005](https://doi.org/10.1145/1070838.1070856) | Gözlem |
| Bellek duvarı | [Wulf ve McKee 1995](https://doi.org/10.1145/216585.216588) | Kusursuz önbellek varsayımı |
| 44 GB, 900.000 çekirdek | [Cerebras 2024](https://www.cerebras.ai/press-release/cerebras-announces-third-generation-wafer-scale-engine) | Çekirdek başına 49 KB hesap |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Engel ışığın 7,5 cm'si | Tel, seçme ve okuma birlikte | İki katlı dairede ışık yetişir |
| Yerellik yoksa hiyerarşi gizleyemez | Yalnız bağımlı, dağınık okumada | Sıralı ve bağımsız okumada bekleme örtülür |
| Yığma bunu kapasiteyle öder | Düştü | Kapasite artar |
| 16 KB ölçümü 5 çevrimle uyumlu | Düştü | Frekans ölçülünce 6,0 çevrim |
| Basamaklar geometriyi gösterir | Düştü | Hücre türü, adres çevirisi ve yük karışık |
| Burks1946 | Çıktı | Kararı taşımıyordu |

**Ölçümler.** Süreler okuma başına ortancadır.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 16 KB; 1 GB, bağımlı | `basamak.exe 15`, 2 süreç × 15 tur, %7-66 | 1,4; 144-148 ns |
| Uzağa %1; %10 | Aynı koşu | 2,9-3,0; 17-18 ns |
| 1 GB, dolu makine | Aynı program, 4 süreç, çoğu %70 üstü | 205-310 ns |
| Dağınık; sıralı; sekiz gezi | `dotnet run karsi.cs`, 9 tur, %99 ve %57 | 359; 14; 41 ns |
| 2 MB; 300 MB | `dotnet run erisim.cs 2 300`, 7 tur, dolu makine | 18; 150 ns |

**Doğrulanamadı:** bugünkü tellerin hızı; üç kat hızlı tel hesapla sınandı. Hücre yoğunluğu ve 4 çevrim haberden alındı, bildiriler açılmadı. Seçme ile okumanın payı ölçülmedi. Sınanan işlemci Tablo 2-9'daki çip değil. Arama başına 10 okuma varsayımdır.

## DB-08: bulgular

**Fikir:** Önbelleğin arkasındaki veritabanı isabeti değil ıskayı görür; boş açılan önbelleğin dolma süresini de gelen okuma değil, veritabanının tavanı belirler.\
**Geçersiz kılan:** Oran düşerken ıska sayısı artmıyorsa, veritabanını başka işler dolduruyorsa ya da beklenen yük boş önbellekle de taşınıyorsa bir puan kararı değiştirmez.

Bağımsız denetim 36 bulguya baktı: 22'si ayakta, 11'i düzeltildi, 3'ü düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 500'den 1.000 sorgu/sn'ye, %100 | Hesap | 50.000 okuma/sn; yalnız ıskadan gelen sorgular |
| Aynı puan %90'da %10 artış, %99,9'da on bir kat | Hesap | Okuma sayısı sabit |
| Ortalama okuma %9 uzar | Hesap | 0,5 ve 5 ms varsayım |
| Dört havuzda ıska %0,053-7,85 | [Nishtala ve ark. 2013](https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf), Tablo 2 | Süre yazılmaz: alt yazı ile metin çelişiyor |
| Dolu kümeden doldurmak dönüşü günlerden saatlere indirdi | Aynı bildiri, 4.3 | Aynı veriyi tutan dolu küme |
| Boş açılışta ilk an 50.000 istenir, 240 saniyede tavana iner | Hesap, benzetim | Eşit dağılım, tavan 2.000, yeniden deneme yok |
| Servis beklenen yükü boş önbellekle taşıyabiliyor mu? | [Ulrich 2016](https://sre.google/sre-book/addressing-cascading-failures/) | Önbellek eklenirken |
| `GetOrCreateAsync` her ıskada sorguyu çalıştırır, `HybridCache` bir kez | [Bellek içi önbellek](https://learn.microsoft.com/aspnet/core/performance/caching/memory), [HybridCache](https://learn.microsoft.com/aspnet/core/performance/caching/hybrid) | Tek uygulama örneği |
| Sorgu başına sayfa: `total_logical_reads` / `execution_count` | [sys.dm_exec_query_stats](https://learn.microsoft.com/sql/relational-databases/system-dynamic-management-views/sys-dm-exec-query-stats-transact-sql) | Mantıksal okuma |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Veritabanının yükü %100 arttı | Sorgu sayısı arttı | Başka iş varsa pay, sayılan birime göre değişir |
| Yük 50.000'e çıkar | İlk anda 50.000 istenir | İstenen, bitirilen değildir; yığılmada ilk saniye bile daha az |
| Önbellek artık kapasitenin parçasıdır | Koşula bağlandı | Boş önbellekle yük taşınıyorsa değildir |
| Dolduktan sonra yük 500'e döner | Düştü | Birlikte dolanların süresi birlikte biter, ikinci dalga gelir |
| Tavanın altı yeter | Tavandan alçak sınır | 1.100'lük tavanda 1.000 altta kalır, pay kalmaz |
| Iska isabet kadar ucuzsa karar değişir | Yazıya girmedi | Durum sayısı sınırlı tutuldu |

**Ölçümler.** Hepsi sayımdır, süre ölçülmedi; makine bir bölümünde doluydu.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Boş açılış, eşit dağılım | `dotnet run soguk.cs`, sabit tohum, 1 koşu | 241. saniye, geri çevrilen %48 |
| Okumaların yarısı sekizde bire | Aynı program, `YariyiAlan` 0.125, 1 koşu | 227. saniye, %31 |
| İkinci dalga; ömre 0-300 sn rastgele pay | Aynı program, birer koşu | Tepe 18.445; 1.783 sorgu/sn |
| Ayrı önbellekli dört sunucu | Benzetim, 1 koşu | 961. saniye |
| Aynı anahtara 200 istek | `dotnet run Izdiham.cs`, 3 tur, 3 koşu | `MemoryCache` 200, `HybridCache` 1 sorgu |
| 500 ve 1.000 ıska, iki tarama | EF Core, LocalDB, 3 koşu | 7.390 ve 8.890 sayfa; 500 ıskanın payı 1.500 |

**Doğrulanamadı:** SQL Server'ın saniyelik sayaçları LocalDB'de boş döndü, belgeden alındı. `HybridCache` ortak ikinci katmanla denenmedi; on sunucuda on sorgu, belgedeki sınırdan çıkarımdır. Veritabanı belleğinin de soğuk olduğu açılış ölçülmedi. Tavanlar varsayımdır.

## DB-09: bulgular

**Fikir:** Bir parçayı bellekte tutmaya değen en uzun okuma aralığı, bir okumanın ücretinin parçanın yer kirasına oranıdır; belleğin nereye kadar büyüyeceğini son GiB'ın önlediği okumalar söyler.\
**Geçersiz kılan:** Bekleyen bir kullanıcı ya da tavanına dayanmış disk varsa, kopyanın ömrü iki okumanın arasından kısaysa ya da önlenen okuma faturayı küçültmüyorsa hesap geçmez.

Bağımsız denetim 22 bulguya baktı: 11'i ayakta, 10'u düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 64 GiB farkı ayda 184 $ | [EC2](https://aws.amazon.com/ec2/pricing/on-demand/), m7i.4xlarge ile r7i.4xlarge | us-east-1, Linux, isteğe bağlı, 730 saat, 24.12.2026 |
| Saniyede bir okuma 0,005 $/ay; 3.000 okuma, 125 MiB/sn ücretsiz | [EBS fiyatı](https://aws.amazon.com/ebs/pricing/), [gp3](https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html) | Ücretsiz pay aşılmış |
| Başabaş 228 saniye; GiB başına 575 okuma/sn | Hesap | 8 KB, dağınık okuma |
| Öteki sunucu çiftlerinde 256 ve 311 saniye | Hesap | r8g-m8g, m7i-c7i |
| Sunucunun sürekli tavanı 20.000 | [EBS-optimized](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html) | Günde en az bir kez, 30 dakika 40.000 |
| 32 sayfalık istekte 7,1 saniye; aktarım ücretliyse 21 | [I/O characteristics](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-io-characteristics.html); hesap | İstek en çok 256 KiB |
| Nesne deposunda 13,3 saat, 1 MB'ta 6,2 dakika | [S3](https://aws.amazon.com/s3/pricing/); hesap | Aynı bölge, aktarım ücretsiz sayıldı |
| Sabit disk dört saat, SATA SSD beş dakika | [Appuswamy ve ark. 2019](https://doi.org/10.1145/3318163), Tablo 1 | 4 KB, 2018 fiyatı |
| 1 KB için 400 saniye | [Gray ve Putzolu 1986](https://dsf.berkeley.edu/cs286/papers/fiveminute-tr1986.pdf) | Yalnız Kaynakça'da |
| Disk okuması sayfa düzeyindedir | [Pages and extents](https://learn.microsoft.com/sql/relational-databases/pages-and-extents-architecture-guide) | Veri dosyası |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| 1987'de başabaş beş dakikaydı | Kaynakça'ya indi | 1 KB için; 4 KB'ta 100 saniye |
| Disk erişim başına ücret ister | İkiye ayrıldı | gp3 saniyelik hakkı, nesne deposu okumayı satar |
| Hepsini tutmak hiçbirinden ucuz | Düştü | 40.000 okuma/sn sunucunun sürekli tavanını aşıyor |
| Aralık ortalama hızdan bulunur | İki okumanın arası | Aynı dakikaya yığılan okumada ortalama yanıltır |
| 2019 hesabı | 2018 fiyatları | Fiyat ile yayın yılı ayrı |
| Kalıcı kural, geçici sayı | Kavram çıktı | Yerine son GiB'ın getirisi geldi |
| GrayGraefe1997 | Yazıya girmedi | Kararı değiştirmiyordu |

**Ölçümler.** Süre ölçümü yok, aralıklar hesaptır; sayılan disk isteğidir.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 14.286 sayfalık tarama, soğuk | `sqlcmd -i lok.sql`, 4 koşu, dolu makine | 284-331 istek |
| Dağınık bin satır, soğuk | Aynı betik | 1.050 dolayında istek, istek başına bir sayfa |
| Yazıdaki T-SQL, bilinen yük | 40 sn pencere, LocalDB | 33,5 ve 35,6 okuma/sn; beklenen 33-35 |
| Fiyat programı | `dotnet run basabas.cs` | 228,0 sn; 13,3 saat; 575 |

**Doğrulanamadı:** S3'ten aynı bölgeye aktarımın ücretsizliği ham metinde aranmadı. T-SQL üretimde ve beş dakikalık pencerede koşulmadı. Hesap gerçek bir gp3 faturasında, paket diskte, Azure'da ve SQL Server lisansıyla sınanmadı. Son GiB örneğinin dağılımı uydurmadır.

## DB-10: bulgular

**Fikir:** Tam toplamanın duraklamasını gezilen canlı nesneler ile yaşlı alanda ölüp biriken kayıtlar uzatır; bellek eklemek canlıdan arta kalan yeri büyütüp toplamayı seyreltir.\
**Geçersiz kılan:** Başvuru sayan çalışma zamanlarında, tam toplamanın arka planda yürüdüğü ayarda ve eklenen yer yeni kayıtla doldurulduğunda geçmez.

Denetim 32 bulguya baktı: 18'i ayakta, 12'si düzeltildi, 2'si düştü. Eski kayıt oranları sonradan ölçüldü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Köklerden ulaşılamayan nesne çöptür | [.NET, Fundamentals](https://learn.microsoft.com/dotnet/standard/garbage-collection/fundamentals) | Belleği gezen toplayıcı |
| Nesnelerin çoğu genç ölür | [Ungar 1984](https://doi.org/10.1145/800020.808261) | Berkeley Smalltalk ölçümü |
| Yer açma adımında ölüler de süreye girer; boş yer büyüyünce toplama seyrelir | [Wilson 1992](https://doi.org/10.1007/BFb0017182) | Seyrelme: canlı ve giriş hızı sabit |
| Tam toplama varsayılan olarak arka planda, genç toplama durdurarak | [.NET, Background GC](https://learn.microsoft.com/dotnet/standard/garbage-collection/background-gc) | Ayar açık |
| Kapsayıcıda sınır %75; bellek %90 dolunca durduran tam toplamaya yönelme | [.NET, GC ayarları](https://learn.microsoft.com/dotnet/core/runtime-config/garbage-collector) | Sınır elle verilmemiş; 80 GB altı bellek |
| Kısa duraklamalı toplayıcı pahalıdır, gecikmeyi kötüleştirebilir | [Cai ve ark. 2022](https://doi.org/10.1109/ISPASS55109.2022.00005) | OpenJDK 17 |
| Boşluk saatte 17,6'dan 5,9'a iner | Hesap | 1 GB canlı, 5 MB/s, sınır 2 → 4 GB |

| İddia | Ne oldu | Neden |
|---|---|---|
| Çöp 16 katına çıkınca süre değişmez | Yalnız genç ölen çöp için | Yaşlı alanda ölenler süreyi uzattı |
| Bellek iki katına çıkınca sayı yarıya iner | Boş yerin oranına bağlandı | Açılışta boş yer üç katına çıkıyor |
| Süre aynı kalır | "Kısalmaz" oldu | Biriken eski kayıt uzatabilir |
| Java süreleri | .NET 10 ölçümü geldi | Okurun ortamı |
| Arena en ucuzudur; sahiplik denetimi | Yazıya girmedi | Arena için koşulsuz destek yok; ikisi de çalıştırılmadı |
| Canlı küme büyüdükçe nesne başına bedel artar | Düştü | Sakin koşu göstermedi |
| Arşiv boşluğu üç katına çıkarır | 1,9 kat | Üç kat yalnız çöp yokken |

**Ölçümler.** Her koşu ayrı süreç, sonuçlar ortanca.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Canlı 100 bin / 1 / 5 milyon, çöp yok | `kos.ps1`, 5, %29 | 2,0 / 16 / 77 ms |
| 5 milyon kayıt düz dizide | Aynı | 0,16 ms |
| 5 milyon canlı, 5 ve 15 milyon eski | 25, %39 | 0,62 ve 0,87 s |
| 15 milyon canlı, 5 milyon eski | Aynı | 1,17 s |
| Yenilenen önbellek, sınır 200 → 400 MB | `kos.ps1`, 3, %9 | 33 → 17 toplama; toplam 7,8 → 4,4 s; tam toplama 0,25 → 0,31 s |
| Durduran ve arka plan toplamada en uzun boşluk | `kos.ps1`, 5, %29 | 90 ve 15 ms |
| Geçici nesne 16 kat | `dotnet run duraklama.cs -c Release`, 10, yük kaydedilmedi | Genç toplama 19 → 306; tam toplama 19-57 ms |
| Düz dizide her kayda metin | Aynı program, 4 | 80-104 ms |

**Doğrulanamadı:** fiyat servisi kurgudur; 48 baytlık nesnenin oranları 215 baytlık kayda kabaca taşındı. Sunucu toplayıcısının süreleri, arka plandaki 15 ms'nin nedeni ve sıkıştırmanın süredeki payı ölçülmedi.

## DB-11: bulgular

**Fikir:** İşlemci bir koşulun cevabını beklemeden geçmişe bakıp yol seçer; kısa bir döngünün süresini yapılan işlemden çok yanılmaların payı belirleyebilir, sıralamak cevabı okunabilir kılmanın yalnız bir yoludur.\
**Geçersiz kılan:** Koşul hemen hep aynı cevabı veriyorsa, gövde pahalı ya da yan etkiliyse, derleyici dallanmayı kaldırıyorsa ya da süreyi veritabanı belirliyorsa yanılmayı azaltmak bir şey kazandırmaz.

Bağımsız denetim 28 bulguya baktı: 19'u ayakta, 7'si düzeltildi, 2'si düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Yanlış tahmin 16-20 çevrim yitirtir | [Fog 2026](https://www.agner.org/optimize/microarchitecture.pdf), 12.4 | Ice Lake ve Tiger Lake |
| Yanılma başına 5,6 ns; Fog'dan 3,5-8,7 ns | Hesap | Yarı yarıya yanılma; 2,3-4,6 GHz |
| Tutmayan tahmin beklemeye yakın sürer; önbellekteki izi kalır | [Kocher ve ark. 2019](https://doi.org/10.1109/SP.2019.00002), giriş | Koşul bellekten bekliyorsa |
| Tahminci son cevapların dizilişine bakabilir | [Yeh ve Patt 1992](https://doi.org/10.1145/139669.139709) | Bugünkü Intel'in yapısı yayımlanmış değil |
| .NET 10 döngü içindeki dallanmayı bilerek bırakır | [ifconversion.cpp](https://github.com/dotnet/runtime/blob/release/10.0/src/coreclr/jit/ifconversion.cpp) | release/10.0 |
| gcc dönüşümü `-O1` ve üstünde dener | [GCC](https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html), `-fif-conversion` | Garanti yok |
| Maske %3,6 yanılmada öne geçer | Hesap: 0,20 / 5,6 | Tek toplama; süreçlerde %2,8-4,0 |
| Sıralama 14. geçişte, maskeye karşı iki yüze yakın geçişte ödenir | Hesap | 37 ns/öğe |

| İddia | Ne oldu | Neden |
|---|---|---|
| 0,515 / 0,048 s | Yerini .NET 10 ölçümü aldı | Başka makine ve derleyici |
| İyileştirme açıkken fark kaybolur | gcc'ye daraltıldı | .NET 10'da fark sürüyor |
| Tutmayanın bedeli 16-20 çevrimlik iştir | Düzeltildi | Yitirilen süredir |
| Kısa dizide `if` kalsın | Düştü | Belirleyen boy değil, aynı dizinin yinelenmesi |
| Yanılma başına 25 çevrim | Yazıya girmedi | Fog'la farkın nedeni bulunamadı |
| YehPatt1991 | Yerini 1992 makalesi aldı | Metni açılamadı |

**Ölçümler.** Değerler ns/öğe. İlk üç satır: `kos.ps1`, 3 süreç × 40 tur, yük %1-54 (ortalama %27).

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Üç diziliş, `if` | Kip A | Karışık 3,24, sıralı 0,43, dönüşümlü 0,41; oran 7,6 (6,3-9,0) |
| Maske | Kip A | Karışık 0,63, sıralı 0,59; `?:` `if` gibi |
| Eşiği geçenlerin payı %2, %5, %50, %75 | Kip B | `if` 0,59, 0,90, 3,43, 1,84; maske 0,63, 0,69, 0,66, 0,62 |
| 2.048, 8.192, 32.768 öğe | Kip C, aynı düzen | `if` 0,86, 1,48, 3,36 |
| `Math.Pow` gövdesi | Ayrı program, 1 süreç, 531 tur, yük kaydedilmedi | Karışık `if` 18,4, maske 30,2; sıralı `if` 15,5 |
| 512 öğe: tek dizi, 512 ayrı dizi | Aynı program | 0,80 ve 5,04 |
| Makine kodu | `DOTNET_JitDisasm`, Tier1 | `if` ve `?:` atlamalı, maske atlamasız |

**Doğrulanamadı:** yanılmalar donanım sayacıyla sayılmadı, süreden çıkarıldı. Yarı yarıya tutan tahminin beklemekten iyi olduğu akıl yürütmedir. 4,6 GHz üst sınırı Intel'in sayfası açılarak denetlenmedi. gcc yeniden koşulmadı; ARM64 ve eski .NET sürümleri denenmedi.

## DB-12: bulgular

**Fikir:** Çekirdekler belleği değişken değişken değil, satır satır paylaşır; aynı satıra sık yazanlar ayrı değişkenlere dokunsa da sıraya girer ve sıraya satırın yolu eklenir.\
**Geçersiz kılan:** İki yazmanın arası el değiştirme süresine göre uzunsa, sayaçlar ayrı satırlardaysa ya da satıra kimse yazmıyorsa kayıp yoktur; düz `++` ile yön kesin değildir.

Bağımsız denetim 28 bulguya baktı: 16'sı ayakta, 9'u düzeltildi, 3'ü düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Yazan çekirdek satırı tek başına tutar, öteki kopyalar geçersiz olur | [Drepper 2007](https://people.freebsd.org/~lstewart/articles/cpumemory.pdf), §3.3.4, §6.4.1 | Geçersiz kılan protokol |
| Ayrı veriler aynı satırdaysa gereksiz trafik doğar | [Bolosky ve Scott 1993](https://www.usenix.org/legacy/publications/library/proceedings/sedms4/full_papers/bolosky.txt), özet, §1 | Donanım tutarlılığı |
| Sekiz iş parçacığı aynı işi tekin 2,7 katında bitirir | Ölçüm | Atomik artırım, arada iş yok, ayrı çekirdekler |
| 40 / 2,3 = artırım başına 17 ns, toplam 140 ms | Hesap | İki sayı ayrı denemeden; 115 ms'yi tam tutturmaz |
| 32 bayt kaydırınca süre yarıya yaklaşır | Hesap, ölçüm | 64 baytlık satır |
| Dolgu aralığı x64'te 64, ARM64'te 128 bayt | [Padding.cs](https://github.com/dotnet/runtime/blob/v10.0.0/src/libraries/System.Private.CoreLib/src/Internal/Padding.cs) | .NET v10.0.0 |
| Düz yazma çekirdekte kısa süre bekletilebilir | Intel 2026, Cilt 3A, §11.2.3 | `++` farkının nedeni olduğu çıkarım |
| 150 ns'de bir artırımda kayıp 2,1 kat | Hesap; ölçümde 2,3 | Sekiz iş parçacığı yine tekten hızlı |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| 1,98 / 0,24 / 0,5 saniye | Yerini .NET ölçümü aldı | İlk deneme iki iş parçacıklıydı, başka ortamdaydı |
| Düz artırımda etki görünmedi | Kayıp var, yönü belirsiz | Tekin 0,47-1,07 katı |
| Düz `++` ile sekizi yine kazanır | Düştü | 1'in üstüne çıkan koşular var |
| Satır her artırımda el değiştirir | Sahip başına ortanca 2,3 artırım | Ortak sayacın döndürdüğü değerlerden sayıldı |
| Ortak sayacı ayırmak işe yaramaz | Boşluk yaramaz, parçalamak yarar | Okurken parçalar toplanır |
| Yalnız okunan satır bedelsizdir | Kimse yazmıyorsa | Komşu alana sık yazılınca okuyan da bekler |
| Az işle de sekizi tekten yavaş | Yazıya girmedi | İki koşuda 1,15 ve 1,01 |

**Ölçümler.** Süreler artırım başına duvar süresinin ortancasıdır; yazıdaki milisaniyeler sekiz milyon artırıma çevrilmiştir. K denemeleri ayrı bir programdır.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Tek; aynı satır; 128 bayt arayla | `kos.ps1`, 3 süreç × 50 tur, %21-83 | 5,34; 14,38; 1,02 ns |
| Araya yapay iş, 100 adım | Aynı betik, 800 bin artırım | Aynı / ayrı satır 2,3 |
| Kaydırma 0; 8; 32 bayt | K1, 60 tur, %54-90 | 17,99; 15,82; 10,52 ns |
| 64 ve 128 bayt aralık | K1 | 1,16 ve 1,11 ns |
| Tek ortak sayaç | K2, 60 tur | 18,7 ns × 2,3 artırım = 43 ns |
| Yedi okuyan, komşuya 5,6 milyon yazma/sn | K3, 60 tur | Okuma 2,2 kat |
| Yazıdaki program, 8 iş parçacığı | `dotnet run sayac.cs`, dolu makine | Yan yana 1,7-2,8; kaydırılmış 0,8-1,7; aralıklı 0,2-0,3 kat |

**Doğrulanamadı:** makine hiçbir ölçümde boş değildi; K denemeleri yinelenmedi. 2,3 artırımın ayrı sayaçlara taşınması çıkarımdır. Düz `++` farkının nedeni ve aralıklı düzenin neden sekizde bire inmediği ölçülmedi. AMD, ARM64, çok işlemcili makine ve .NET 8/9 denenmedi.

## DB-13: bulgular

**Fikir:** Bütün işlerin tek tek geçtiği bir adım varsa en yüksek hızı o adımın süresi belirler; tavanı sunucu sayısı değil, kilit tutma süresi ve iş kuralı oynatır.\
**Geçersiz kılan:** Kilit zamanın bir bölümünde boşsa ya da tutma süresini dolu sunucular uzatıyorsa sunucu eklemek hızı artırır.

Bağımsız denetim 29 bulguya baktı: 12'si ayakta, 15'i düzeltildi, 2'si düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| En çok 125 fatura/s; süre 256'dan 512 ms'ye | Hesap: 1.000 / 8; 32 × 8, 64 × 8 | Tek satır, sunucular hep dolu |
| 56 ms kilit dışı işle 4, 8, 16 sunucu: 62,5, 125, 125 | Hesap | Sunucu başına bir fatura |
| Değişiklik kilidi transaction sonuna dek tutulur | [Kilit rehberi](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide) | Yalıtım düzeyinden bağımsız |
| İyileştirilmiş kilitlemede de bekleyen, ilk transaction'ın sonunu bekler | [Optimized locking](https://learn.microsoft.com/en-us/sql/relational-databases/performance/optimized-locking) | Denenmedi |
| Commit, günlük diske yazılınca döner | [Kalıcılık](https://learn.microsoft.com/en-us/sql/relational-databases/logs/control-transaction-durability) | Tam kalıcı commit |
| Sırayla yürüyen veri yönetimi iş hacmine üst sınır koyar | [Amdahl 1967](https://doi.org/10.1145/1465482.1465560) | Makalede formül yok |
| Şube ve kısımlar ayrı sıra kullanabilir | [VUK 231/1](https://www.mevzuat.gov.tr/MevzuatMetin/1.4.213.pdf) | Ad ya da özel işaretle ayrılarak |
| Her birim kodunun sırası ayrı yürür | [509 sıra no.lu tebliğ](https://ebelge.gib.gov.tr/dosyalar/tebligler/Dipnotlu_Guncel_Sekli_ile_509_Sira_No%27lu_VUK_Genel_Tebligi.pdf), V.4 | Bazı kodlar yasaklanabilir |
| Geri alınan numara yanar | [SEQUENCE](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-sequence-transact-sql), [IDENTITY](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql-identity-property) | SQL Server |

| İddia | Ne oldu | Neden |
|---|---|---|
| Sunucu sayısından bağımsız | Koşula bağlandı | Sunucular satırı dolduruyorsa |
| Postgres sayıları | Yerini SQL Server ölçümü aldı | Başka makine |
| Tavan seri başınadır | En yoğun serinin payına bağlandı | Yarısı bir serideyse toplam 250 |
| Boşluk kabulse tavan kalkar | "Bu hesap sınır koymaz" | Sıradaki sınır görünür |
| Tepe 116/s iken bekleme 50 ms | Yazıya girmedi | Formülü sonraki yazının konusu |
| Fatura yedi günde düzenlenebilir | Yazıya girmedi | Hukuki dayanak gibi okunurdu |

**Ölçümler.** `dotnet run Numara.cs tam`, düzen başına 5 × 2 s, ortanca; yük başta %54, sonda %74. Kilit altındaki 8 ms yapaydır.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Kilitli sayaç, 1 ve 16 istemci | Tablo 1 | 110 ve 110/s; fatura 9,0 ve 143,3 ms |
| Sekiz seri, 16 istemci | Tablo 1 | 802/s (668-913); hesap 820 |
| Dizi nesnesi, 1 ve 16 istemci | Tablo 1 | 109 ve 1.602/s (1.534-1.818) |
| Numara sonda, 16 istemci | Tablo 2 | 1.825/s; sınır istemci sayısı |
| Yüz numara birden | Tablo 2, 1 istemci | 10.850 numara/s |
| 56 ms kilit dışı iş; 4, 8, 16 istemci | Tablo 3 | 60, 111, 110/s |
| 200 faturanın 20'si geri alındı | Aynı koşu | Aradaki eksik: sayaçta 0, dizide 19 |
| EF Core'da numara alma sırası | EF Core 10.0.0, hız ölçülmedi | Geri almadan sonra boşluk yok |

**Doğrulanamadı:** iyileştirilmiş kilitleme Express'te açılamadı. İstemci ile sunucu arasında ağ yoktu. Açılıştaki 256 ve 512 ms hesaptır. Kanunun her boşluğu yasaklayıp yasaklamadığı metinde açık değil; boşluksuzluk iş kuralı olarak verildi. 2026'daki tebliğ değişikliklerine bakılmadı.

## DB-14: bulgular

**Fikir:** Sunucular ortak bir kilidin içinde birbirinden tek tek onay bekliyorsa kilidin süresi sunucu sayısıyla uzar; tepe noktasından sonra eklenen sunucu iş hacmini azaltır.\
**Geçersiz kılan:** Onaylar birlikte beklenir ya da kilit dışına çıkarsa, veya kilidi alan istek çok seyrekse otuz iki sunucuda da eklemek kazandırır.

Bağımsız denetim 32 bulguya baktı: 18'i ayakta, 11'i düzeltildi, 3'ü düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 32 sunucuda tur 751 ms, 4.261 istek/s; sekizden %13 az | Hesap | Yük aracı tur tur ilerler |
| Tepe 14 sunucuda, 5.469 istek/s; √(95 / 0,5) = 13,8 | Hesap | Aynı düzen |
| Kilidin tavanı 32'de 4.878, 24'te 6.061 istek/s | Hesap | %1 satış, tek kilit; geliş düzeni gerekmez |
| Rastgele gelişte sekiz sunucu 7.200 dolayı, tepe 12 dolayı, 32'de 5.000'in altı | Kuyruk hesabı, olay benzetimi | Aynı kilit |
| Çekişme ve eşgüdüm iki katsayıyla yazılır (0,05 ve 0,005) | [Gunther 2008](https://arxiv.org/abs/0808.1431), denklem 5-6 | Pay sunucu sayısıyla düzgün büyür |
| Aynı dört sayıya sabit pay (32'de 8.818) ve sabit tavan (4.975) da oturur | Hesap | Sapma en çok %3,5 ve %4,1 |
| Bir program 9 çekirdekte 4,7 kata çıktı, 48'de tek çekirdeğin %35'ine indi | [Boyd-Wickizer ve ark. 2012](https://people.csail.mit.edu/nickolai/papers/boyd-wickizer-locks.pdf), 2.2 | Linux 2.6.39, bekleyenle uzayan kilit |
| Onaylar birlikte ya da kilit dışında beklenirse 11.800 dolayı | Hesap | En yavaş onay 0,5 ms |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Dört ölçüm cevabı belirler | Açılışa kilidin tarifi eklendi | Üç ayrı eğri aynı sayılara oturuyor |
| Çift sayısı eğriyi aşağı çevirir | Yerini kilidin içindeki onaylar aldı | Konuşma sunuculara bölüşülürse eğri düzleşir, inmez |
| Pay büyüyorsa eğri iner | Düştü | 5.000'de dolan veritabanında da büyür, eğri düz kalır |
| Güncellemeler çoğu zaman aynı anda düşer | Yük aracı tur tur ilerler | Eski tarif tablodaki sayıları üretmiyordu |
| Tavan bugünkünün altındaysa ekleme | Eşik %10 üstü oldu | 4.878 ile 4.908 farkı ölçüm oynamasına karışır |
| ±%3 hata tahmini 2.700-8.400'e yayar | Yazıya girmedi | Üst uç, eksi eğimde ne yapıldığına bağlı |

**Ölçümler.** Sunucu yerine iş parçacığı, haber yerine bellek yazması; ağ yok. Birim bin istek/s.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Haberler kilit içinde, 8 ve 16 iş parçacığı | `deney.cs -- 600 11`, 11 × 600 ms, %23-30 | 1.551 (1.132-1.738) ve 893 (722-1.184) |
| Haberler kilitsiz, 8 ve 16 | Aynı koşu | 1.902 ve 2.085 |
| Kilitte haber yedide sabit, 16'nın 8'e oranı | `karsi.cs -- 300 15`, 15 × 300 ms, %90 | 1,01 (0,65-1,91) |
| Haber sayısı büyüyor, aynı oran | Aynı koşu | 0,55 (0,22-1,27) |
| `tepe.cs`, dört ölçüm | Tek koşu, hesap | Tepe 13,8; 32'de 4.253 |
| `tepe.cs`, en çok %3,5 oynatılmış ölçümler | Tek koşu, hesap | 3.017; biri atılınca 1.407-4.962 |

**Doğrulanamadı:** gerçek ağ ve birden çok sunucu denenmedi; ölçüm 14'ü ya da 4.261'i doğrulamaz. Karşı deneme sakin makinede yinelenmedi. Tek iş parçacıklı koşu çok oynadığı için ölçümden katsayı çıkarılmadı. Boyd-Wickizer yazısının yayın yeri kendi metninde geçmiyor.

## DB-15: bulgular

**Fikir:** Makinelere bölünen işin süresini en yüklü parça belirler; bölünemeyen en büyük birim küçülmedikçe makine eklemek değil, yerleşimi değiştirmek ya da o birimi bölmek kazandırır.\
**Geçersiz kılan:** Bir kaydın işi her makinede aynı sürmüyorsa (yavaş makine, belleğe sığınca ucuzlayan parça) paydan çıkan hızlanma tutmaz; büyük müşteri yinelenen iş olmadan bölünebiliyorsa 2,5 kat tavanı kalkar.

Bağımsız denetim 27 bulguya baktı: 12'si ayakta, 14'ü düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| On makine 4,6 saat (2,17 kat), yüz makine 4,06 saat (2,46 kat) | Hesap | Müşteri bölünmüyor, küçükler eşit dağılıyor |
| Üç makine 4 saat | Hesap | Büyük müşteri yalnız |
| İşin süresi en yavaş adımınınkidir | [DeWitt ve Gray 1992](https://pages.cs.wisc.edu/~dewitt/includes/paralleldb/cacm.pdf), "skew" | Sonuç bütün adımları bekler |
| Karma ile bölmek de çarpıklığa açıktır | [DeWitt ve ark. 1992](https://minds.wisc.edu/items/9e1b846e-6e92-4cc7-b30e-bc6991c31d8a), TR1098 s. 3 | Aynı anahtar aynı yere gider |
| Yedek kopyayla sıralama 891, kopyasız 1.283 s | [Dean ve Ghemawat 2004](https://static.googleusercontent.com/media/research.google.com/en//archive/mapreduce-osdi04.pdf), 5.3-5.4 | Google, 2004 |
| Anahtara ek yükü yayar, toplam bütün eklerden okunur | [DynamoDB belgesi](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html) | Ek hesaplanıyorsa tek kayıt tek yerden okunur |
| Bölümlenmiş tablonun bütün bölümleri aynı veritabanındadır | [SQL Server belgesi](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes) | |
| Hazırlık işin yarısıysa ona bölmek 2,8 saat, 7 + 3 makine 2,29 saat | Hesap | Hazırlık her parçada yinelenir |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Trafiğin %40'ı | Süresi verilen gece hesabı | Sürekli trafikte bitiş anı yok |
| Boşalan makine iş çalar | Kuyruğun sırasına bağlandı | Büyük iş sona kalırsa yine 4,6 saat |
| En büyük pay küçükse karma yeter | Müşteri sayısı koşulu eklendi | Yüz eşit müşteride ortanca 6,67 kat |
| Bölünen anahtarda okuma çok yere gider | Yalnız toplam ve rastgele ek için | Hesaplanan ek tek yeri gösterir |
| Geride kalan parça | Geride kalan görev | Kaynak adı yavaş makine için kullanıyor |
| Örnek sorgu hızlanmayı kanıtlar | Düştü | Süre ölçmez, yükün yerini sayar |

**Ölçümler.** Saatler hesaptır; hızlanma aynı turun tek iş parçacıklı koşusuna göredir.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Büyük parça kuyruğun başında, dört iş parçacığı | `dotnet run -c Release`, 9, %100 ve %43 | 2,43 kat (2,05-2,67); hesap 2,50 |
| Büyük parça sonda | Aynı koşu | 1,80 kat (1,26-1,97); hesap 1,82 |
| Eşit müşterileri ona rastgele dağıtmak | Python benzetimi, 20.000 ve 2.000 deneme | Yüz müşteride 6,67, 10.000'de 9,55 kat |
| Uydurma tablo, on parça | `sqlcmd`, sonuç her koşuda aynı | Satıra göre 7,86, yüke göre 2,15, tavan 2,50 |

**Doğrulanamadı:** on ayrı makine ve DynamoDB denenmedi. DeWitt ve ark. 1992'nin VLDB baskısı açılmadı; teknik raporun deney bölümü okunmadı. %40'lık müşteri kurgudur.

## DB-16: bulgular

**Fikir:** Bekleyen iş işlemciyi bırakır, yerini bırakmaz; saniyede en çok kaç iş biteceğini yer sayısının ortalama tutma süresine bölümü verir ve yoldaki en küçük tavan geçerlidir.\
**Geçersiz kılan:** İş sürekli akmıyorsa ya da yerini bırakmadan aynı havuzdan ikinci yeri istiyorsa bu hesap kullanılamaz.

Bağımsız denetim 31 bulguya baktı: 20'si ayakta, 9'u düzeltildi, 2'si düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Tavan 100 istek/s, işlemci %5; işlemcinin tavanı 2.000 | Hesap | 4 ms katılırsa 99,8 |
| İçerideki iş = hız × süre | [Little 1961](https://doi.org/10.1287/opre.9.3.383), s. 383 | Uzun süreli ortalamalar, durağan süreç; dağılım ve sıra düzeni önemsiz |
| 120 istek/s'de sıra dakikada 1.200 büyür, son gelen 12 s bekler | Hesap | Kimse vazgeçmezse |
| .NET alt sınırın üstündeki iş parçacıklarını talep sürdükçe ekler | [Microsoft 2022](https://learn.microsoft.com/en-us/dotnet/core/diagnostics/debug-threadpool-starvation) | Ekleme hızı beklemenin türüne bağlı |
| `.Result` ve `.Wait()` iş parçacığını tutar | [Microsoft 2025](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/best-practices) | |
| Havuz en çok 100 bağlantı açar; dolunca istek bekler, sonra istisna alır | [Microsoft 2026](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql-server-connection-pooling) | Varsayılan ayar, aynı süreç ve bağlantı dizesi |
| İş parçacığı çoğalınca iş hacmi düşebilir | [Welsh ve ark. 2001](https://doi.org/10.1145/502034.502057), Şekil 2 | C, Linux 2.2.14 |
| Fatura 200/s ve 150 ms; gece hesabı 4,125 ve 3,11 saat | Hesap | Yazıdaki kurgu |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| "200 iş parçacığın var" | Alt ve üst sınır 200'e sabitlendi | Yalnız üst sınır 200'e varıldığını göstermez |
| Eşzamansız yazmak hızlandırmaz | Koşula bağlandı | Çağrı kısalmaz; sıra varsa hız ve toplam süre düzelir |
| Havuzu büyütmek kuyruğu veritabanına taşır | Koşula bağlandı | Veritabanı tavandaysa |
| Küçük havuz daha çok iş çıkarır | Genel hâli düştü | Yalnız dağılan güncellemede görüldü |
| 50 bağlantı en az 1,4 kat önde | Düştü | Yinelemede oran 1,04-1,34 |

**Ölçümler.** `kos.ps1`, üç tur, ikinci turda sıra ters; yük ortancaları %7-59. Dış servis yapay beklemedir.

| Deneme | Komut, tekrar, yük | Sonuç (ortanca) |
|---|---|---|
| 400 istemci, 2 s bekleme | 5 s ısınma, 4 s ölçüm | 200 iş parçacığı 99,3; 400 iş parçacığı 199,1; eşzamansız 197,1 istek/s |
| Aynısı, servis 50 yerli | Aynı, eşzamansız | 25,0 istek/s |
| Okuyan sorgu, 500 istemci | 3 s ve 4 s | Havuz 50: 908/s, 55 ms; havuz 500: 849/s, 569 ms |
| Dağılan güncelleme | Aynı; iki oturum, ilkinde yük %65-96 | 50 bağlantı altı turda da önde, fark %4-49 |
| İç içe iki bağlantı, havuz 10 | Tek koşu, 3 s bekleme sınırı | 9 işçi çalıştı, 10 işçi hiç iş bitirmedi |
| Kendin dene | `dotnet run havuz.cs`, tek koşu | Havuz 10: 92, 20: 187, 40 ve üstü: 374-375 iş/s |

**Doğrulanamadı:** gerçek ağ ve ASP.NET Core denenmedi. Ana ölçümde sıra programın kapısındaydı; SqlClient'ın kendi sırası yalnız iç içe denemede çalıştı. İkinci `DbContext` örneği koşulmadı, iç içe denemeden çıkarımdır. Little 1961 taranmış kopyadan okundu.

## DB-17: bulgular

**Fikir:** Düzensiz gelen istekler sunucunun boş anlarına denk gelmez ve birikeni ancak boş pay eritir; bekleme bu yüzden yükle orantılı değil, doluluğun boş paya oranıyla büyür.\
**Geçersiz kılan:** Yük dalgalıysa, gelişler ve işler birlikte düzenliyse ya da aynı sıradan birden çok sunucu besleniyorsa bugünkü üç sayıdan çıkan hesap tutmaz.

Bağımsız denetim 25 bulguya baktı: 19'u ayakta, 5'i düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| %80'den %88'e yanıt 50'den 83 ms'ye | Hesap, benzetim | Tek sunucu, tek sıra, rastgele geliş, düz yük |
| %50'den %90'a yanıt 5, bekleme 9 kat | Hesap, benzetim | Aynı |
| Doluluk, meşgul geçen sürenin payıdır; geliş ve iş sabitse bekleme sıfırdır | [Harchol-Balter 2024](https://www.cs.cmu.edu/~harchol/Probability/book.html), s. 241 ve 516 | Doluluk %100'ün altında |
| Formül rastgele gelişte kesin, başka gelişte yaklaşık | [Whitt ve You 2019](https://doi.org/10.1016/j.orl.2019.01.001), s. 101, denklem 7 | Tek sunucu |
| 100 ms ortalama sınırına kadar yük %12,5 artabilir | Hesap | k = 10 ms |
| İşlemci eşit bölüşülürse ortalama yanıt iş dağılımına bağlı değildir | [Scully ve ark. 2020](https://arxiv.org/abs/1907.10792), v3 s. 25 | Rastgele geliş |
| Tek sıradan dört işlemci: %80'de 17,5, %95'te 55 ms | [Technion 2005](https://serveng.technion.ac.il/files/Lectures/MultiServer.pdf), s. 21 ve 24; hesap | Yük de dört kat |
| Cevabı bekleyen sabit kullanıcılar daha az bekletir | [Schroeder ve ark. 2006](https://www.usenix.org/conference/nsdi-06/open-versus-closed-cautionary-tale), s. 246 | Aynı doluluk |
| 99. yüzdelik ortalamanın 4,6 katı | Hesap, benzetim | İşlerin çoğu kısa, azı uzun |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Her istek 10 ms | Ortalama 10 ms | İşler eşitse %80'de yanıt 30 ms çıkar |
| Bekleme 1/(1 − doluluk) ile büyür | Öyle büyüyen yanıttır | Bekleme, doluluk/(1 − doluluk) ile büyür |
| Geliş ya da iş düzenliyse %95 rahattır | İkisi birden gerekir | Tek başına biri 103-104 ms verir |
| Dalgada sıra durmadan uzar | Düştü | Sakin yarıda erir |
| En yoğun dakikaya bakmak yeter | Kuşkuda istek kaydı kullanılır | On saniyelik dalga dakikalıkta görünmez |
| Dağılımı bilmek gerekmez | "Yük düzse" koşulu eklendi | Saklı dalgada hesap 83, benzetim 978 ms |

**Ölçümler.** İlk dört satır benzetimdir; makinenin yükü sonuçlarını değiştirmez.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Rastgele geliş ve iş, %80 / %88 / %95 | `dotnet run bekleme.cs`, 4 milyon istek | 50,0 / 83,3 / 198 ms |
| %95: yalnız iş, yalnız geliş, ikisi düzenli | Aynı koşu | 104 / 103 / 10 ms |
| %67,5 ile %92,5 arasında dalga, yük %10 fazla | 40 × 3 saat | 978 ms |
| Aynı dalga, kayıttan | `bekleme.cs -- istek.csv`, 3 × 12 saat | 870-920 ms |
| Gerçek iş parçacığı, 1 ms'lik iş, %80 ve %90 | 1 × 12 s, %68-99 | 5,35 ve 8,81 ms; hesap 5,33 ve 8,78 |

**Doğrulanamadı:** HTTP, EF Core ve SQL Server yükü denenmedi. 4,6 katı ve %54 sınırı kaynaktan değil, hesap ve benzetimden. Kingman 1961'in yalnız künyesi görüldü; hiçbir iddia ona dayanmıyor.

## DB-18: bulgular

**Fikir:** Yükü dağıtmak için bütün kuyrukları bilmek gerekmez: güncel sayaçla rastgele iki adayın boşunu seçmek yığılmanın çoğunu önler; bilgi bayatladıkça tablonun tamamına bakan kural en kötüye döner.\
**Geçersiz kılan:** Sunucu aynı anda çok iş yapıyorsa kazanç küçülür; tablo çok seyrek yenilenirse rastgele, tek dağıtıcı gönderdiğini sayıyorsa en boşa gitmek, kayıt sunucunun belleğindeyse yakınlık öne geçer.

Bağımsız denetim 43 bulguya baktı: 29'u ayakta, 13'ü düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Rastgelede en yüklü sunucu 5,5, iki adayda 3; bir milyonda 8,8 ve 4 | Hesap ve benzetim | İstekler sırayla yerleşir, hiçbiri bitmez |
| İki adayda en yüksek yük çok daha yavaş büyür | [Azar ve ark. 1994](https://doi.org/10.1145/195058.195412), Teorem 1 | Güncel sayaç, yüksek olasılık |
| %90 dolulukta 100 yerine 26 ms; üçüncü aday 20 ms | [Mitzenmacher 2001](https://doi.org/10.1109/71.963420), formül; hesap | Çok sunucu, birer iş, ortalama 10 ms |
| Tablo eskidikçe önde giden kural iki kez değişir | [Mitzenmacher 2000](https://doi.org/10.1109/71.824633), s. 11, Şekil 2; benzetim | 100 sunucu, %90; gönderilen tabloya eklenmiyor |
| YARP varsayılanı `PowerOfTwoChoices`; her kopya kendi gönderdiğini sayar | [Belge](https://learn.microsoft.com/aspnet/core/fundamentals/servers/yarp/load-balancing), [2.3.0 kodu](https://github.com/dotnet/yarp/tree/v2.3.0) | `LeastRequests` eşitlikte ilk sunucuda kalır |
| `hash … consistent` az anahtar taşır | [nginx](https://nginx.org/en/docs/http/ngx_http_upstream_module.html) | Sunucu eklenince |
| İsabet %99'dan %95'e inerse doluluk %84'ten %100'e çıkar | Hesap | 10 ve 60 ms, saniyede 80 istek |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| "Tam bilgi gerekmez" | Koşula bağlandı | Güncel tam bilgi 26 ms'yi 11'e indirir |
| Olasılık katlanarak düşer | Düzeltildi | Her basamağın payı en çok öncekinin karesidir |
| Bilgi bayatsa rastgele daha iyi | Yalnız çok bayatta | Önce en boşa giden bozulur, iki aday uzun süre önde kalır |
| Çok kopyada en boşa gitme | Düzeltildi | Eşitliği rastgele bozan sürüm iki adayı geçiyor |
| Eşik, rastgelenin yanıtının 3,5-4,2 katıdır | Yazıya girmedi | On altı işli sunucuda 1,9 |

**Ölçümler.** Süre ölçümü yok; tohumu sabit benzetim. Aksi yazmıyorsa 100 sunucu, %90 doluluk, 10 ms iş.

| Deneme | Komut, tekrar, yük | Sonuç (rastgele, iki aday, en boşu; ms) |
|---|---|---|
| Güncel sayaç | `hesap.py`, 5 × 600.000 istek | 99, 26, 11 |
| 50 ms'de bir yenileme | Aynı | 99, 40, 119 |
| İki adayın rastgeleye yenildiği aralık | Aynı | 359 ms; %80 dolulukta 184 |
| Gönderdiğini ekleyen tek vekil, 1 s yenileme | `karsi.cs`, 3 × en az 400.000 | 99, 49, 44 |
| On kopya | `hesap.py`, 5 koşu | İki aday 42; `LeastRequests` 87, eşitlik rastgele bozulunca 36 |
| Tek dağıtıcı, eşit iş | `hesap.py`, 5 koşu | Sırayla 10,1; iki aday 17,8 |
| On altı işli sunucu, 5 ms yenileme | `yuk.cs`, 1 milyon istek, tek koşu | 13,7; 10,6; 132 |

**Doğrulanamadı:** YARP ve nginx çalıştırılmadı, kurallar koddan ve belgeden benzetildi. Kendi gönderdiğini ekleme yalnız tek dağıtıcıyla denendi. 2000 makalesinin şekli sayfa görüntüsünden okundu.

## DB-19: bulgular

**Fikir:** Zaman aşımına uğrayan istemciler yeniden deniyorsa kısa bir dalganın bıraktığı kuyruk kendini besler; yük kapasitenin altına indiğinde bile servis faydalı iş çıkaramaz.\
**Geçersiz kılan:** Yeni istek × en çok deneme kapasitenin altındaysa, kuyruk kapasite × zaman aşımının altında ucuz retle kesiliyorsa ya da birer istek bekleten çağıranların sayısı bu çarpımın altındaysa döngü kurulmaz.

Bağımsız denetim 28 bulguya baktı: 16'sı ayakta, 9'u düzeltildi, 3'ü düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Bir saat sonra faydalı iş 0, kuyruk 9,4 milyon, bekleme 157 dakika | Hesap ve benzetim | Sınırsız kuyruk, 1 s, üç yeniden deneme |
| Tetik geçer, döngü sürer; asıl neden döngüdür | [Bronson ve ark. 2021](https://doi.org/10.1145/3458336.3465286), §1 ve "Trigger vs. Root Cause" | Tanım |
| Boş önbellek de döngü kurar | Aynı yazı, §2.2 | Uygulama cevap gelmeden vazgeçiyor |
| İşlemci 10 s kısılınca faydalı iş 600'e indi, dönmedi; 9 s'de döndü | [Huang ve ark. 2022](https://www.usenix.org/conference/osdi22/presentation/huang-lexiang), §5.2 | MongoDB, 6.200 istek/s; 500 s izlendi |
| 22 olayın yarısından fazlasını yeniden deneme sürdürdü | Aynı yazı, §2 | Seçilmiş raporlar, genel oran değil |
| %10 bütçe çarpanı 1,1'de tutar | [SRE, 21. bölüm](https://sre.google/sre-book/handling-overload/), "Deciding to Retry" | İstemci başına |
| Standart işleyici üç kez yeniden dener, deneme başına 10 s | [Microsoft 2026](https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience) | Denenmedi |
| Sınırlayıcı her kopyada ayrı sayar | [Microsoft 2026](https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit) | ASP.NET Core |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Toparlanma için talep 250'nin altına inmeli | Gerekli, pratikte yetersiz | 240'ta birikim on saatten uzun sürede erir |
| Kuyruğu sınırlamak yeter | Sınır, kapasite × zaman aşımının altında olmalı | 2.000 sınırında faydalı iş 0 |
| 500 sınırı güvenlidir | En kötü kapasiteye bağlandı | Kapasite 400'e inince faydalı iş 3'ün altında |
| Bütçe döngüyü keser | Koşullu | Birikimi silmez, 27 dakika sürer; 950 istekte yetmez |
| Bırakılan işi atlamak sınırsız kuyruğu kurtarır | Düştü | Süresi dolmak üzere olan işe başlanıp geç bitiriliyor |
| Yalnız benzetim yeter | Düştü | Port açmadan gerçek zamanlı deneme yapıldı |

**Ölçümler.** Kapasite 1.000, dalga 1.500, olağan 800 istek/s. Benzetim makinenin yükünden etkilenmez.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Gerçek zaman, sınırsız kuyruk | `gercek.cs`, 1 × 20 s, 5 s dalga; işlemci %60-100 | Faydalı iş 4. saniyede 0, 15 saniyede dönmedi; saniyede 1.000 iş bitti |
| Aynısı, sınır 500 | Aynı | Dalgada yaklaşık 1.000/s, sonra 800 |
| Dalgasız denetim | Aynı | 20 saniye 800/s |
| Yeniden deneme yok; %10 bütçe | `toparlan.cs`, benzetim | 746 s ve 1.616 s'de toparlandı |
| Sınır 500; 2.000 | Aynı | Dalgada 1.000/s, hemen döndü; dönmedi |
| Ret bedeli işin %10'u; %40'ı | Benzetim | Döndü; dönmedi |
| Birer istek bekleten 900; 1.100 çağıran | `kapali.py`, benzetim | Döndü; 0/s |

**Doğrulanamadı:** gerçek HTTP sunucusu, kopan bağlantı, standart işleyici ve devre kesici denenmedi. SRE kitabının 2016 yılı sayfadan doğrulanmadı; sayfadaki telif 2017.

## DB-20: bulgular

**Fikir:** Kuyruk kapasite yaratmaz; işi tüketicinin sonraki boş zamanına taşır, bu yüzden geçici dalgayı yutar, kalıcı fazlalığı beklemeye ve sonunda redde çevirir.\
**Geçersiz kılan:** Fazlalık bitiyor, en yüksek birikim kuyruğa ve süre sınırına sığıyor ve sonunda eriyorsa kuyruk, gerekirse çok büyüğü, doğru araçtır ve kuyruksuz sistemden çok iş bitirtir.

Bağımsız denetim 34 bulguya baktı: 21'i ayakta, 12'si düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 10.000 saniyede dolar, son giren 1.000 saniye bekler, sonra saniyede 100 ret | Hesap | Boş başlangıç, sabit hızlar, yeniden gönderme yok |
| İki kat yer dolmayı ve beklemeyi ikiye katlar, ret aynı kalır | Hesap, deneme | Aynı |
| Beş dakikalık dalga 150.000 biriktirir, 12,5 dakikada erir | Hesap | 1.500, sonra 800; çıkış 1.000 |
| Eriyen kuyruk ile erimeyen ayrıdır; ikincisi yalnız gecikme ekler | [Nichols ve Jacobson 2012](https://doi.org/10.1145/2208917.2209336), s. 2 ve 4 | Ağ; fazlalığın nedeni orada başka |
| Sürekli dolu tamponda dalgaya yer kalmaz | [Gettys ve Nichols 2011](https://doi.org/10.1145/2063166.2071893), s. 3 | Ağ |
| Sipariş işlemede sıra birikse de kabul yeğlenir | [Yanacek](https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs) | Amazon'un kendi anlatımı |
| Sınırda varsayılan en eskiyi atmaktır | [RabbitMQ 4.4](https://www.rabbitmq.com/docs/maxlength) | Sınır ayarlıysa; ret yalnız yayıncı onayıyla bildirilir |
| Sınırda yeni gelen hata alır | [Service Bus](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quotas) | 24 Aralık 2026'daki belge |
| Varsayılan `Wait`; `DropOldest`'ta `TryWrite` `false` dönmez | [.NET Channels](https://learn.microsoft.com/en-us/dotnet/core/extensions/channels), deneme | `itemDropped` verilirse atılan görülür |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| O anda gelen mesajın beklemesi | "İçeri girebilen son bildirim" oldu | Dolu kuyruğa gelen reddedilir |
| Fazlalık gecikmeye ve belleğe çevrilir | Ret eklendi | Dolunca fazlalık kapıda kalır |
| Ortalama giriş çıkışın altındaysa kuyruk doğrudur | Üç soruya çevrildi | Gündüz-gece akışında yer, 30 saniyelik kodda süre yetmiyor |
| Önce en yeniyi işlemek | Ürün başına son değeri tutmak oldu | Eski fiyatı göndermenin anlamı yok |
| Kuyruk iş hacmi eklemez | Koşula bağlandı | Dalgada 1.020.000 yerine 1.170.000 iş biter |
| Duruşta birikim / çıkış yeter | Düzeltildi | Duruşun başında gelen 600 saniye bekler |

**Ölçümler.** `dotnet run kuyruk.cs -- 1100 1000 1000000 60`; bellek içi `Channel`, binde bir ölçek, 24 saniyelik iki koşu, işlemci yükü %100'den %68'e. Hızları saat ayarladı; sonuç çıkış hızına kanıt değildir.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 1.000 yer, yeniyi reddet | Yukarıdaki | 10,0 s'de doldu, ortanca bekleme 1,00 s |
| 2.000 yer, yeniyi reddet | Aynı | 20,0 s ve 2,00 s |
| 1.000 yer, en eskiyi at | Aynı | 0,91 s; yaklaşık 1.400 mesaj atıldı, `false` hiç dönmedi |
| 2 s 1.500, sonra 800 | Aynı; 2.000 yer | Taşmadı, en uzun bekleme yaklaşık 1 s |

**Doğrulanamadı:** RabbitMQ ve Service Bus çalıştırılmadı. Uzayan kalıcı bir kuyruğun tüketiciyi yavaşlatıp yavaşlatmadığı ölçülmedi. İki ağ makalesi ders kopyalarından okundu, sayfa numaraları kopyanındır.

## DB-21: bulgular

**Fikir:** Yazma başına sabit bedel büyükse birlikte yazmak iş hacmini artırır; kaydın süresini, dolma beklemesi ile silinen kuyruğun farkı belirler, bu yüzden yazıcı boşalınca birikeni hemen almak iki yükte de çalışır.\
**Geçersiz kılan:** Kayıt başına bedel sabit bedelden büyükse, bozuk kayıt bütün yığını düşürüyorsa ya da iş geri alınamıyorsa kural olduğu gibi uygulanmaz.

Bağımsız denetim 26 bulguya baktı: 15'i ayakta, 10'u düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 196'dan 6.667 kayıt/s'ye, 34 kat | Hesap | Tek yazıcı, 5 + 0,1n ms |
| Bir saat sonra büyük depoda 32 dk yerine 180 ms, küçükte 5,4 ms yerine 2,5 s | Hesap | Boş başlangıç, rastgele geliş |
| Yüzü beklemek ancak 194/s'de, %99 dolulukta eşitlenir | Hesap | Aynı |
| Birikeni almak 5,4, 7,5 ve 15 ms | Benzetim | 20, 300, 5.000/s; sınır 100 |
| %1 bozukta tavan yüzlük yığında 296, onlukta 920/s dolayı | Hesap | Düşen yığın tek tek yinelenir |
| Günlük, commit'te diske yazılır | [Microsoft 2025a](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-log-architecture-and-management-guide) | Gecikmeli dayanıklılık kapalı |
| Transaction yoksa her deyim ayrı commit eder | [Microsoft 2025b](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-implicit-transactions-transact-sql) | |
| Tek `SaveChanges` tek transaction'dır, deyimler toplanır | [Using Transactions](https://learn.microsoft.com/en-us/ef/core/saving/transactions), [Efficient Updating](https://learn.microsoft.com/en-us/ef/core/performance/efficient-updating) | Belgeden, çalıştırılmadı |
| Birden çok commit tek günlük yazmasını paylaşabilir | [DeWitt ve ark. 1984](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1984/ERL-m-84-5.pdf), bölüm 5.2 | Yazarların kaba hesabı, ölçüm değil |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Tek kuyrukta gündüz ve gece | İki ayrı depo oldu | Gündüzün birikimi geceye taşardı |
| Yük yüksekken bekleme kısalır | Koşula bağlandı | %97 dolulukta bile yüzü beklemek uzatıyor |
| 9.857 ve 468.217 kayıt/s | Çıktı | Yerine bu makinenin ölçümü geldi |
| Birikeni almak hep çalışır | Koşula bağlandı | Değişken bedel baskınsa süreyi uzatabilir |
| Sınırı 50 dolayında tut | Düştü | 5.000/s'de pay kalmaz; sınır yükten hesaplanır |
| Lampson 1983'ün yığın öğüdü | Yazıya girmedi | Hiçbir kararı taşımıyordu |

**Ölçümler.** Dosya ve SQL Server denemeleri diske aynı yolla zorlamaz, süreleri karşılaştırılmaz.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 200 baytlık kayıt, yığın başına diske zorlama | `kos.ps1`, 7 × 1,5 s, %23-27 | 1.140 ve 111.110 kayıt/s, 97 kat; ilk koşuda 92 |
| Yüz `INSERT`, tek bağlantı | `kos.ps1`, 7 × 1,5 s, %21-32 | Tek komut 1,5; tek transaction 2,2; ikisi 11 kat (ilk koşuda 13). Günlük yazması 100, 1, 1 |
| Gerçek kuyruk, 3.000/s | `karsi.cs`, 3 × 3 s, %71 | Birikeni almak 1,4-1,5, yüzü beklemek 18-21 ms; tek tek yetişemedi |
| Gerçek kuyruk, 100/s | Aynı | Tek tek 1,0-1,7, yüzü beklemek 454-559 ms; birikeni almak 1,2, 1,6 ve 7,7 ms |

**Doğrulanamadı:** 5 ve 0,1 ms kurgudur. EF Core ve kilidin yığın boyunca tutulması denenmedi. DeWitt'in SIGMOD baskısı açılmadı, rapor sürümü okundu. SQL Server'ın commit'leri grupladığı resmî belgede bu adla bulunmadı. "Uyarlamalı yığın" betimleyici addır, birincil kaynağı aranmadı.

## DB-22: bulgular

**Fikir:** Sıralı duran bir tabloya eklemenin okuma bedeli, yığının dokunduğu ayrı sayfa sayısı ile o sayfaların bellekte bulunmama payının çarpımıdır; rastgele anahtar iki çarpanı da büyütür.\
**Geçersiz kılan:** Çok işlemcili sunucuda çok sayıda bağlantı aynı anda ekliyorsa az sayfaya dokunmak çekişme yaratır; orada eklemeler bilerek birkaç sayfaya dağıtılır.

Denetim 34 bulguya baktı: 18'i ayakta, 14'ü düzeltildi, 2'si düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Birincil anahtar kümelenmiş kurulur | [Index design guide](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide) | Aksi yazılmadıkça |
| Dolu sayfaya satır gelince satırların yarısı kadarı taşınır | [Fill factor](https://learn.microsoft.com/en-us/sql/relational-databases/indexes/specify-fill-factor-for-an-index) | SQL Server |
| Okuma = ayrı sayfa × ıska oranı; onuncu haftada 87.600 | Hesap | Tekdüze rastgele anahtar; ölçüm %10 üstünde |
| EF Core boş GUID anahtara sıralı değer üretir | [Generated Values](https://learn.microsoft.com/en-us/ef/core/modeling/generated-properties) | Uygulama değer verirse onu kullanır |
| Sürüm 7 GUID, SQL Server'da dağınık yerleşir | [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562), 5.7; [GUID karşılaştırması](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql/compare-guid-uniqueidentifier-values) | `uniqueidentifier` sırası; denendi |
| `NEWSEQUENTIALID()` gizlilik gerekiyorsa kullanılmaz | [Belgesi](https://learn.microsoft.com/en-us/sql/t-sql/functions/newsequentialid-transact-sql) | Değer tahmin edilebilir |
| Son sayfa çekişmesinde önce `OPTIMIZE_FOR_SEQUENTIAL_KEY`, sonra hash öneki | [PAGELATCH_EX](https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-pagelatch-ex-contention) | Genellikle 16+ işlemci; seçenek 2019+ |
| LSM ağacı değişikliği erteleyip toplu birleştirir | [O'Neil ve ark. 1996](https://doi.org/10.1007/s002360050048), özet ve 2.2 | Arama birden çok parçaya bakabilir |

| İddia | Ne oldu | Neden |
|---|---|---|
| Taşınca her ekleme bir okuma getirir | Düzeltildi | Satır başına okuma ıska oranı kadardır, bire yaklaşır |
| Çekişmede dağınık anahtar kazanır | Düştü | Microsoft GUID'i önermiyor: geniş anahtar, sık bölünme, düşük doluluk |
| SQLite hızları | Çıktı | Yerine SQL Server ölçümü girdi |
| Zamana göre sıralı GUID tek seçenek | İkiye ayrıldı | Sürüm 7 okumayı azaltmadı, EF Core'un değeri azalttı |
| Okuma, yazma ve yer büyütmesi (RUM sanısı) | Çıktı | Okurun kararını değiştirmiyordu |
| Ayrı indeks 4,4 milyon satırda taşar | 3,9 milyon | Kayıt 27 değil 28 bayt |

**Ölçümler.** On haftalık denemede okuma, son 150.000 satır içindir.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Üç anahtar, 512 MB sunucu sınırı | `ekle.cs`, 3 tekrar, %11-16 | Okunan sayfa: `bigint` 1, rastgele GUID 96.600 (95.599-99.197), sıralı GUID 18 |
| Aynı koşuda yer ve günlük | Aynı | 37.512 ve 54.485 sayfa; günlük 1,56 kat |
| Aynı koşuda yığın süresi | Aynı | Rastgele GUID 13'ten 60 ms'ye; `bigint` 4-8 ms |
| 1.200 MB sınırı | `karsi.cs`, 1 koşu, dolu makine | 0 okuma |
| GUID ayrı indekste | Aynı | 8.132 sayfa, 59 okuma, 103 MB günlük |
| 150.000 satır tek sıralı yığında | Aynı | 37.348 okuma; hesap 29.000 |
| Okurun programı, 1 milyon satır, 320 MB | `dotnet run anahtar.cs`, 1 koşu | Son 100.000 satırda `Guid.NewGuid` 32.989, `CreateVersion7` 34.227, öteki ikisi 0 |

**Doğrulanamadı:** Son sayfa çekişmesi, çareleri ve LSM ağacı denenmedi. Hesapla ölçüm arasındaki farkın (%10, tek yığında %29) nedeni bilinmiyor. 60 ms'nin okuma ve yazma payı ayrılmadı. `bigint` tablosunun ilk tekrarında bellek sınırı geç devreye girdi. Sürüm 7 başka veritabanında denenmedi.

## DB-23: bulgular

**Fikir:** İndeksin kullanılıp kullanılmayacağını, eşleşen satırlar için tabloda okunacak dağınık sayfaların maliyeti ile bütün tabloyu okumanın maliyeti belirler; karar satır yüzdesiyle değil, satır sayısının sayfa sayısına oranıyla tahmin edilir.\
**Geçersiz kılan:** İstenen bütün kolonlar indeksteyse, koşul kümeleme anahtarındaysa ya da sayfaya yüzlerce dar satır sığıyorsa sayfa sayısının dörtte biri kuralı geçmez.

Bağımsız denetim 29 bulguya baktı: 14'ü ayakta, 13'ü düzeltildi, 2'si düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| İndeks kaydı satırın yerini tutar; kapsayan indeks tabloya gitmez | [Index guide](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide) | Satır deposu |
| İndekste olmayan kolon için her satırda tabloya gidilir | [Showplan reference](https://learn.microsoft.com/en-us/sql/relational-databases/showplan-logical-and-physical-operators-reference), Key Lookup | Kapsamayan indeks |
| Plan maliyetle ve istatistikten kestirilen satır sayısıyla seçilir | [Query processing guide](https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide) | |
| Tarama 64 komşu sayfayı tek okumada alabilir; aramanın sayfaları da önden istenir | [Reading pages](https://learn.microsoft.com/en-us/sql/relational-databases/reading-pages) | |
| Dağınık her satıra bir sayfa okuması yazılır | [Selinger ve ark. 1979](https://doi.org/10.1145/582095.582099), Tablo 2 öncesi | Belleğe sığmayan tablo |
| Eşit fiyatla eşitlik 25.000 satır, %2,5 | Hesap | Sayfada 40 satır |
| Geçiş, sayfa sayısının dörtte biri ile üçte biri arasında | [Tripp 2009](https://www.sqlskills.com/blogs/kimberly/the-tipping-point-query-answers/); plan | Sayfada 1-101 satır; uzman yazısı |
| Dağınık sayfa taramadakinin 4,2 katı yazılır | Plandaki değer | Belgelenmemiş |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Geçiş "yüzde birkaç" | Bu tabloda %0,7 | %2,5 iki okumayı aynı fiyata sayar |
| SQLite'ta geçiş %3-5 | Çıktı | Yerine SQL Server ölçümü |
| Veri indeksle aynı sıradaysa hesap değişir | Süre değişir, seçim değişmez | SQL Server yine %0,7 dolayında geçti |
| Sütun deposu | Çıktı | Denenmedi |
| Adres peşindeki okuma tek tek yapılır | Düzeltildi | Önden istenir, ama toplanamaz |
| Farklı sayfa sayılırsa indeks taramayı hiç geçmez | Düştü | %20'de diskten 25.385 sayfa, taramada 25.042 |

**Ölçümler.** Bir milyon satır, 25.000 sayfa; geçişler tahmini plandan, süreler ortanca.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Seçim, dağınık kolon | Plan | %0,69 indeks, %0,70 tarama |
| Seçim, 4 / 337 satırlık sayfa | Plan | %6,3 / %0,14 |
| Seçim, bellek 1.400'den 700 MB'a | Plan | %0,69'dan %0,89'a |
| Süre, tablo bellekte | `sqlcmd -i deneme.sql`, 21, %9-29 | İndeks/tarama: %2,5'te 63/79, %5'te 111/84 ms |
| Süre, önbellek boş | Aynı, 7 | %0,5'te 151/181, %0,7'de 206/182 ms |
| Tarih sırası, %2,5, önbellek boş | 11, %67 | 130/235 ms |
| Kapsayan indeks, %5, bellekte | 21, %9-29 | 8 ms, tarama 89; 115 sayfa |
| EF Core, %5, kapsayan indeksle | Tek koşu | Bütün kolonlar 25.094, `SumAsync` 115 sayfa |

**Doğrulanamadı:** paralel plan, SQL Server'ın öteki sürümleri, bulut diski ve 700 MB altındaki bellek ayarı denenmedi. 4,2 katın resmî kaynağı bulunamadı. Önbelleği boşaltmak diskin kendi önbelleğine dokunmaz. %2,5'te bellekteki sürelerin aralıkları örtüşüyor, süredeki geçiş tek sayıya bağlanmadı.

## DB-24: bulgular

**Fikir:** Raporun süresini satır sayısı kadar seçilen yol belirler; yol tek bir satır sayısı tahminiyle seçilip saklandığı için, seçenekleri tahminin tutmadığı durumda da hesaplayıp süre sözünü bozanı elemek gerekir.\
**Geçersiz kılan:** Kapsayan indeksteki gibi iki uçta da aynı yol en iyiyse planın kime göre saklandığı fark etmez; en iyi yol da sözü bozuyorsa yeni bir erişim yolu gerekir.

Bağımsız denetim 30 bulguya baktı: 18'i ayakta, 11'i düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Satır başına 40 µs; 1 milyonda 40 s, tarama 2 s, geçiş 50.000 satır | Hesap | Kurgu; satırlar dağınık, veri diskten |
| Eniyileyici yollara sayfa okuması ve işlemci işinden maliyet biçer; plan saklanır | [Query processing guide](https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide) | |
| Plan, derlendiği andaki değere göre kurulur | [Recompile](https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/recompile-a-stored-procedure) | Varsayılan ayar |
| Bir deyime birden çok plan saklanabilir | [PSP optimization](https://learn.microsoft.com/en-us/sql/relational-databases/performance/parameter-sensitive-plan-optimization) | SQL Server 2022+, uyumluluk 160+, belirgin çarpıklık |
| `OPTIMIZE FOR` planı verilen değere göre kurdurur | [Query hints](https://learn.microsoft.com/en-us/sql/t-sql/queries/hints-transact-sql-query) | |
| Güncelleme eşiği 50 milyon satırda yaklaşık 224.000 değişiklik | [Statistics](https://learn.microsoft.com/en-us/sql/relational-databases/statistics/statistics); hesap | Büyük tablo |
| İndekssiz iç içe döngü kapatılınca zaman aşımı kalmadı, yavaşlayan olmadı | [Leis ve ark. 2015](https://doi.org/10.14778/2850583.2850594) | PostgreSQL, 113 sorgu |
| 1.001 rapor: 80 / 44 / 2.002 s | Hesap | 1.000 küçük, 1 büyük; planlama 1,9 ms |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Büyük girdide kazanan plan hiç denenmedi | O değerle hiç hesaplanmadı | Eniyileyici planları ilk seçimde çalıştırıp yarıştırmaz |
| Söz katıysa en kötüsü sınırlı plan | Yalnız sınır sözün altında ve yük azsa | Saniyede 3 raporda tarama birikir |
| Seyrek sorguda yeniden planla | Planlama süresi çağrı sayısıyla çarpılır, istatistik güncel olmalı | Yeni plan da eski istatistiğe bakar |
| Yeni yüklenen 200.000 satır 8 s | Numarası değişen eski satırlar | Yeni satırlar yan yana durur |
| Kapsayan indeks 1 milyon satırı 3 ms'de toplar | Düştü | En hızlı koşu 199 ms |
| Selinger1979 | Çıktı | Kararı değiştirmiyordu |

**Ölçümler.** 2 milyon satır, 26.361 sayfa. Sayfa sayıları yazıdaki betikten, süreler aynı boyda ikinci bir tablodan, veri bellekteyken.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Önce küçük, sonra büyük müşteri | `sqlcmd` | Büyük rapor 3.064.237 sayfa |
| Ters sıra | Aynı | İkisi de 26.361 |
| 40.000 satırın numarası değişti | Aynı, yeni planla | 1 satır beklendi, 120.073 sayfa; istatistikten sonra 26.361 |
| Kapsayan indeks | Aynı | 7 ve 2.849 sayfa |
| Tek satırlık 2.000 müşteri eklendi | Aynı | Çoklu plan devreye girdi |
| 1 milyon satır | `kos.ps1`, 20, %6-46 | İndeks yolu 1.612, tarama 371 ms |
| 1.000 satır | Aynı | 2,7 ve 143 ms |
| 10.000 satır | Aynı | 27,5 ve 143,9 ms; eniyileyici taramayı seçti |
| Yeniden planlama | 20 × 50 çağrı | 4,5 ve 2,6 ms |

**Doğrulanamadı:** EF Core denenmedi; parametreli metin (`sp_executesql`) aynı davrandı. Çoklu planın çarpıklık eşiği belgede yok. 40 µs kurgudur: önbellek boşken 1.000 satırda 26,8, 1 milyonda 2,8 µs ölçüldü. İstatistik yenilenince 200.000 satırda taramaya geçilmesi önceki yazının sayfa kuralına dayanır, o boyda denenmedi.

## DB-25: bulgular

**Fikir:** Uzaktaki birine giden küçük bir sayfanın süresini hattın genişliğinden çok gidiş dönüş sayısı ile bir gidiş dönüşün süresi belirler; öneri, üç terimin (turlar, sunucunun işi, bayt/bant) en büyüğüne dokunuyorsa kazandırır.\
**Geçersiz kılan:** İletim en büyük terimse (penceresi yeterli 1 GB'lık dosya, 1 megabitlik hat) ya da dolu hattaki sıra turu uzatıyorsa hattı genişletmek öne geçer.

Bağımsız denetim 43 bulguya baktı: 28'i ayakta, 14'ü düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| 667'den 663 ms'ye; kazanç en çok 11 ms | Hesap, iki ayrı program | 150 KB, 110 ms, altı tur, boş hat |
| TCP bir, TLS 1.3 bir, TLS 1.2 iki tur ister | [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html) §3.5; [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446.html); [RFC 5246](https://www.rfc-editor.org/rfc/rfc5246.html) | Tam el sıkışma |
| İlk pencere için en çok 10 parça önerilir | [RFC 6928](https://www.rfc-editor.org/rfc/rfc6928.html) §2 | Aşan sunucular var |
| Pencere turda ikiye katlanır; boşta kalınca başa döner | [RFC 5681](https://www.rfc-editor.org/rfc/rfc5681.html) §3.1, §4.1 | Kayıp yok; ikincisi öneridir |
| Fiberde gidiş dönüş 84 ms | Hesap; [Singla ve ark. 2015](https://arxiv.org/abs/1505.03449) | 8.417 km, kuş uçuşu |
| Bant iki katına çıkarken gecikme en çok 1,2-1,4 kat iyileşti | [Patterson 2004](https://archive.ll.mit.edu/HPEC/agendas/proc04/invited/patterson_keynote.pdf) | 2004 değerlendirmesi |
| 64 KB pencereyle 1 GB iki hatta da 28,5 dakika | [RFC 7323](https://www.rfc-editor.org/rfc/rfc7323.html); hesap | Pencere ölçekleme kapalı |
| On binde bir kayıpta tek aktarım 10 megabiti aşamaz | [RFC 3819](https://www.rfc-editor.org/rfc/rfc3819.html) §8.5.1 | Klasik TCP |
| Boşta kalmış bağlantı 447, dörtte bir boy 445, penceresi büyümüş bağlantı 125, yakın kopya 73, yakın aktarıcı 183 ms | Hesap | Aynı sayfa ve yol |

| İddia | Ne oldu | Neden |
|---|---|---|
| 900 ms, 100 KB | 670 ms, 150 KB | Altı tur 900 etmez; 100 KB tur eşiğinde |
| On kadar gidiş dönüş | Altı | TLS 1.2 ile yedi |
| Gigabaytlık yedekte bant belirler | Koşula bağlandı | Dar pencerede hat dolmaz |
| Yakın aktarıcı 158 ms | 183 ms; uzak bağlantı boştaysa 480 | Müşteri yanındaki yavaş başlangıç unutulmuştu |
| 100 ms yapay gecikmeyle denemek | Yerini hesap programı ve `curl` aldı | Tarayıcının yavaşlatması turları taklit etmez |
| HTTP/3 ve 0-RTT | Yazıya girmedi | Kararı değiştirmiyor |
| 45 sitenin %18'i bantla sınırlı | Yazıya girmedi | Aynı işi 1 megabitlik hat görüyor |

**Ölçümler.** Süreler hesaptır; aşağıdakiler yalnız varsayımları sınar.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| Gerçek `HttpClient` ve TLS, taklit yol | `dotnet run hat.cs`, sanal saat, üç koşu aynı | TLS 1.3 6,07, TLS 1.2 7,07 tur; açık bağlantı boşta 4,07, hemen ardından 1,14 |
| 60 KB'lık gerçek sayfa | `curl.exe --tlsv1.3 --compressed`, 10 koşu, %68 | Tur 41, gövdenin kalanı 9 ms |
| Aynı sayfa, yazıdaki satır | `curl.exe --compressed`, 1 koşu | 297 ms; program 352, `pencere = 50` ile 279 |
| Sekiz pencere varsayımı | Hesap | Kazanç 1,6-6,7 ms |

**Doğrulanamadı:** gerçek uzak bağlantıda pencerenin büyümesi ve boşta kalınca başa dönmesi ölçülmedi; `hat.cs` ikisini de varsayar. Sitedeki geniş pencerenin sunucudan mı vekilden mi geldiği ayrılamadı. Patterson'ın dergi makalesi açılamadı, sunumu okundu. RFC 5246 ile Linux belgesinin indirilmiş metni yok.

## DB-26: bulgular

**Fikir:** Bir hesabı karta vermek ancak kart her satıra işlemciden az süre harcıyorsa kazandırır; o zaman başabaş, sabit bedelin iki satır süresinin farkına bölümüdür ve taşınan baytlar satır arttıkça erimez.\
**Geçersiz kılan:** Satırlar kartın belleğinde duruyor ya da orada çok tur işleniyorsa taşıma payı düşer; satırlar beklenerek toplanıyor ya da kart boş kalıyorsa başabaşı geçmek yetmez.

Bağımsız denetim 29 bulguya baktı: 18'i ayakta, 10'u düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Kolay hesapta kart hiç öne geçmez; fark 51'den 75 µs'ye çıkar | Hesap | Açılıştaki 2 ve 3 ns her boyda aynı |
| 12 ns'lik satırda başabaş 5.556; üstünlük 4 katı geçmez | Hesap | Sade kod, tek çekirdek, beklemeden çalışan kart |
| İşlemci az sayıda iş parçacığını çabuk bitirmek, kart çok sayıda hafif parçacığı birlikte yürütmek için tasarlanır | [NVIDIA 2026a](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/), "Differences between Host and Device" | Üretici anlatımı |
| Kart 32'lik gruplarla yürütür; ayrılan yollar ayrı ayrı işlenir | [NVIDIA 2026b](https://docs.nvidia.com/cuda/cuda-programming-guide/03-advanced/advanced-kernel-programming.html); 2026a, "Branching and Divergence" | NVIDIA |
| 14 hesapta kart ortalama 2,5 kat önde, ikisinde işlemci | [Lee ve ark. 2010](https://doi.org/10.1145/1815961.1816021), Şekil 1 | GTX280 ile Core i7-960; taşıma dışarıda; yazarlar Intel'den |
| Altı istek 4 µs kazandırır, ilki 25 ms bekler | Hesap | Saniyede 200 istek |
| On kolay turda başabaş 8.696 | Hesap | Her tur ayrı başlatılır, 10 µs seçildi |
| Rastgele dizilişte grupların %64'ünde ağır satır bulunur | Hesap | 32 satırdan biri 2.048 tur |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Başabaş = sabit bedel / işlemcinin satır süresi | Bölen, iki satır süresinin farkı | Eskisi kartın satır bedelini sıfır sayar |
| Satır ağırsa kart kazanır | Rakip sade döngüyse | Vektör komutları satırı 12'den 0,8 ns'ye indirdi |
| Veri karttaysa kart kazanır | Yalnız karttaysa ilk satırdan | Kopya iki yerdeyse sabit bedel kalır |
| Dallanma kazancı eritir | Kararı kendiliğinden çevirmez | Kart yine 70 kat öndeydi |
| Sekiz çekirdek 1 milyon satırda kartla başa baş | Düştü | Çekirdekler 1,6 kat öndeydi |
| GarlandKirk2010 | Çıktı | Metni açılamadı |

**Ölçümler.** Satır 12 bayt gider, 4 döner; süreler ortanca, işlemci / kart.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 12 ay, 1.000 / 5.000 satır | `kos.ps1`, 301, %6-20 | 8,9 / 31 µs; 44 / 42 µs |
| 12 ay, 1 milyon | Aynı, 21 | 9,4 / 2,0 ms |
| Kolay hesap, 1 milyon | Aynı, 21 | 1,2 / 2,0 ms; 4 milyonda kart %15 uzun |
| Ağır satırlar dağınık, veri kartta | Aynı, 201 | Tur 20, süre 12,6 katı |
| 1.000 satır, kart 0 / 20 / 100 ms boş | `dotnet run karsi2.cs`, 41, %21-100 | 46 / 266 / 841 µs |
| Vektör komutları, 1 milyon | Aynı, 101 | 12,1'den 0,8 ms'ye; kart 2,5 ms |
| Yazıdaki program, 12 ay | `kart.cs`, 18 koşu, çoğu dolu makine | Başabaş 3.346-10.811 |

**Doğrulanamadı:** boş kalan kartın neden yavaşladığı ve sunucu kartındaki davranış bilinmiyor. Belleğini işlemciyle paylaşan kartlar, AMD ve Intel kartları denenmedi. Vektör komutlarındaki kazancın hangi değişiklikten geldiği ayrılmadı. Lee ve arkadaşlarının sayfa aralığı eşleştirilmedi.

## DB-27: bulgular

**Fikir:** Bir programın ulaşabileceği hız, işlemcinin tepesi ile bellek yolunun hızının bayt başına işlemle çarpımından küçük olanıdır; yolu bekleyen programı hızlı işlemci hızlandırmaz.\
**Geçersiz kılan:** Yoğunluk dirseğin sağındaysa, yeni işlemci daha hızlı bellekle geliyorsa ya da yol boşken sınırı kodun kendisi koyuyorsa hızlı işlemci işe yarar; zincirleme okumada yol boş olsa da yaramaz.

Bağımsız denetim 23 bulguya baktı: 14'ü ayakta, 6'sı düzeltildi, 3'ü düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Süre 60 saniyede kalır | Hesap | Yol, önbellek ve program aynı |
| İşlem yoğunluğunda yalnız ana bellekten gelen bayt sayılır; hız, tepe ile yol × yoğunluğun küçüğünü aşamaz | [Williams ve ark. 2009](https://www.osti.gov/servlets/purl/1407078), yazar kopyası | Üst sınır |
| Dirsek 5'ten 10'a kayar; yoğunluk 8'de kazanç 1,6 kat | Hesap | Açılış sayıları |
| Opteron X2'den X4'e dirsek 1,0'dan 4,4'e kayar | Aynı makale | Kâğıt üstünde, bellek kanalları aynı |
| X4'te seyrek matris çarpımı saniyede 4,2 milyar işlem; tepe 74 | Aynı makale | Elden geçirilmiş kod, yoğunluk 0,25 |
| Bellek bekleyen iş parçacığı çalışıyor sayılır | [Gregg 2017](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html) | İşletim sisteminin işlemci göstergesi |
| Kazanç, işlemcinin katını da yol / akış oranını da aşamaz | Hesap | Aynı program, aynı bayt |
| 1 baytlık sayılar 15 s; 30 senaryo birlikte 6 s, yeni işlemciyle 3 s | Hesap | En iyi durum |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Hızlı işlemci hiçbir şey kazandırmaz | Koşula bağlandı | Yol ve önbellek aynı kalmalı |
| Yoğunluk 5'in üstündeyse hızlı işlemci işe yarar | Düzeltildi | 5 ile 10 arasında kazanç kısmi |
| 8 bit, hızlı işlemciyi yararlı kılar | Düzeltildi | Yoğunluk 2'de kalır; süre yine de dörtte bire iner |
| Yol doluya yakınsa alma, uzaksa al | Düştü | Eşiği yok; yol %64 doluyken çekirdek eklemek 1,42 kat kazandırdı |
| Küçük veride hızlanıyorsa suç erişim düzenindedir | Düştü | Sırayla okuyan tek iş parçacığı da yolu dolduramadı |
| Rastgele erişimin makaledeki dayanağı | Düştü | O satır önden getirmeyi anlatıyor; yerine ölçüm kondu |

**Ölçümler.**

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| 4'ten 8 çekirdeğe | `cati.exe`, 21 tur, 200 ms; yük %14-23 | 0,5 işlemde 1,02, 32 işlemde 1,48 kat; ölçülen/çatı 0,86-1,01 |
| Aynısı, dolu makine | Kısa tekrar; yük %57-88 | 1,18 ve 1,74 kat |
| Sekiz hesap ayrı ve birlikte | `cati.exe`, 21 tur; yük %2-20 | 287 ms ve 38 ms, sonuçlar aynı |
| Zincirleme okuma | `dotnet run karsi.cs`, 9 tur; yük %55-94 | Yolun %1'i; küçük veride 31 kat hızlı |
| Düz `float` toplaması | `dotnet run cati.cs`, 5 koşu; makine dolu | Yolun %8'i; küçük veride hızlanmadı |

**Doğrulanamadı:** Gerçek bir işlemci değişimi ve 1 baytlık döngü denenmedi. Makalenin basılı metni açılamadı, yazar kopyası okundu. Yük yalnız koşuların başında ve sonunda okundu. Çekirdek başına hızın neden düştüğü ölçülmedi.

## DB-28: bulgular

**Fikir:** Ana bellekteki bir sayıyı işlerken enerjiyi hesap değil getirme ve komut yönetimi harcar; bir öneri bu iki kalemden sildiği kadar, özel çip ayrıca bedelini karşıladığı kadar değerlidir.\
**Geçersiz kılan:** Sayı başına komut çoksa ya da veri önbellekten geliyorsa büyük kalem komutlardır; hızlanan pay küçük, ömür kısa ya da iş azsa çip bedelini çıkarmaz.

Bağımsız denetim 28 bulguya baktı: 14'ü ayakta, 13'ü düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Toplama devresi 0,1 pJ, komutun tamamı 70 pJ, ana bellekten 64 bit 1.300-2.600 pJ | [Horowitz 2014](https://doi.org/10.1109/ISSCC.2014.6757323), Şekil 1.1.9 | 45 nm, basit işlemci, kaba değer |
| Getirmek devrenin 6.500-13.000, komutun 9-19 katı | Hesap | 32 bit, satırın hepsi kullanılıyor |
| 1.300 pJ yalnız giriş çıkış; 7 nm'de toplama 3,3 kat ucuz, DDR aynı | [Jouppi ve ark. 2021](https://doi.org/10.1109/ISCA52012.2021.00010), Tablo 2 | 64 bit başına |
| Boyutla gerilim birlikte küçülürse alan başına güç değişmez | [Dennard ve ark. 1974](https://doi.org/10.1109/JSSC.1974.1050511) | Gerilim durunca, saat da hızlanıyorsa iki katına çıkar |
| Saat artışını 100 W dolayındaki soğutma sınırı ile yavaşlayan gerilim düşüşü durdurdu | Horowitz 2014 | Ucuz soğutucu, ofis gürültüsü |
| Genel amaçlı iyileştirme 7, özel devre 500 kat az enerji | [Hameed ve ark. 2010](https://doi.org/10.1145/1815961.1815968) | Video kodlama, dört işlemcili yongaya göre |
| İşlem birimi dışını silmek 20 kat | [Hameed ve ark. 2011](https://doi.org/10.1145/2001269.2001291) | Aynı çalışma |
| TPU watt başına 41 kat, ana sunucuyla 17 kat | [Jouppi ve ark. 2017](https://doi.org/10.1145/3079856.3080246) | Altı uygulamanın geometrik ortalaması |
| Teklifin neti +7,28; üç değişiklikte −5,68, −1,36, −4,24 milyon | Hesap | Kurgusal teklif |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Bellek erişimi işlemin yüzlerce katı | Düzeltildi | Devre ile komutun tamamı ayrı sorulmalı |
| 70 pJ genel yüktür | Düzeltildi | Toplama dahil komutun tamamı |
| Özel çip yalnız genel yükü attığı için kazanır | Düzeltildi | Yükü silmek 20, özel devre 500 kat |
| Sayı başına tek komut | Düzeltildi | Düz döngü dört komut; kazanç 1,11 değil 1,43 kat |
| Sayıyı yarıya daraltmak hep çipten çok siler | Yazımda düzeltildi | Döngüye bir komut giriyor; eşitlik 700 pJ'de |
| Önbellekten 32 bit, 64 bitin yarısına gelir | Düştü | Kaynağı yok |

**Ölçümler.** Süre ve enerji ölçülmedi; yalnız komut sayıldı, enerji sayıları hesaptır.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| `int[]`, düz döngü | `DOTNET_JitDisasm`, `DOTNET_TieredCompilation=0`; bir döküm; yük %83 | Sayı başına 4 komut |
| `short[]`, düz döngü | Aynı | Sayı başına 5 komut |
| `int[]`, `Sum()` | Aynı | 32 sayıda 25 komut |

**Doğrulanamadı:** Bugünün büyük çekirdeğinde ve 7 nm'de komutun tamamının enerjisi, geniş komutun enerjisi, 2.600 pJ'lik üst ucun neyi kapsadığı bulunamadı. Bu makinede bellek enerjisi sayacı sıfır gösterdi.

## DB-29: bulgular

**Fikir:** Yeni bir donanımın kazancını, süre hesabının hangi terimini değiştirdiği ve o terim küçülünce sınırın nereye geçtiği belirler; bellek içinde işlem taramayı hızlandırır, kazancı yoldan geçen baytın azlığı kadardır.\
**Geçersiz kılan:** Süreyi yol değil satır başına iş dolduruyorsa ya da bugünkü yol tabloyu zaten baştan sona okumuyorsa iki terimli hesap ve %18 sınırı geçmez.

Bağımsız denetim 24 bulguya baktı: 12'si ayakta, 11'i düzeltildi, 1'i düştü.

| Doğrulanan iddia | Kaynak ve yeri | Koşul |
|---|---|---|
| Üç sorgu 0,105, 4,6 ve 0,1 s; eşitlik taranan verinin %18'inde | Hesap | Kurgusal 100, 1.000 ve 20 GB/s; sonuç taramadan sonra yola çıkar |
| Eşleştirme 5,61, 0,55 ya da 0,11 s | Hesap | Bütün satır, satırın 16 baytı, eşler aynı çipte; eşleştirme işi sıfır sayıldı |
| Birimler arasında doğrudan yol yok; birim çalışırken işlemci o bellek bölümüne giremez | [Gómez-Luna ve ark. 2021](https://arxiv.org/abs/2105.03814), 2.1 | UPMEM |
| %20'lik seçme taşımasız 4,5 kat hızlı, taşımayla işlemciden yavaş | [Frouzakis ve ark. 2025](https://arxiv.org/abs/2504.01948), Şekil 24 | 2.048 birim, 16 çekirdek, 8 GB; ön baskı |
| Beş TPC-H sorgusunun dördü hızlı, ortalama 3,9 kat | Aynı yazı, Şekil 26 | 40 GB; rakip PyArrow |
| Seçme süresinin %80'inden fazlası taşıma | [Lee ve ark. 2025](https://arxiv.org/abs/2511.14400), Şekil 2b | 128 GB, 512 birim, iki yön; ön baskı |
| CXL belleği %59 geç yanıt verir, bandı 10,7 kat dar | [Gholkar ve ark. 2026](https://doi.org/10.1109/isca66397.2026.00061), Tablo IV | Gecikme %60 yükte; Meta'nın kendi ölçümü |
| CXL havuzunda adı verilen tek sağlayıcı Alibaba Cloud | [Tom's Hardware 2026](https://www.tomshardware.com/pc-components/dram/the-cxl-state-of-play-in-2026-ddr4-returns-to-servers-no-certified-switches-yet-and-memory-pooling-limited-to-one-confirmed-deployment) | Haber |
| İndeksle 0,001 s; yükleme altıncı çalıştırmada çıkar | Hesap | Birinci sorgu; indeks sorguyu tek başına karşılar, tablo yeni bellekte kalır |

**Değişen ya da düşen iddialar**

| İddia | Ne oldu | Neden |
|---|---|---|
| Az satır döndüren tarama hızlanır | Koşula bağlandı | Tablo orada durmalı, uygun indeks olmamalı |
| Çok satır isteyen sorgu kazanmaz | Düzeltildi | Ölçüt satır değil, yoldan geçen bayt |
| Eşleştirme isteyen sorgu kazanmaz | Düzeltildi | Yerleşim ve taşınan bayt belirler |
| Eşleşecek satırlar çiplere geri yollanır | Düzeltildi | İşlemcide de eşleşirler; tek yön yeter |
| Çok satır isteyen sorgu eski yolda kalır | Düzeltildi | Taşınan tablonun eski hızı yok; ikinci kopya gerekir |
| CXL'de gecikme farkı %60 | Koşulu yazıldı | %60 yükteki değer; boşta %92 |
| Ölçüm gerekmiyor | Düştü | Tek çekirdekte süreyi yol doldurmuyordu |
| Yol belirlemiyorsa hesap kazancın üst sınırıdır | Yazımda düştü | Oran iki yönde de sapabilir |

**Ölçümler.** Bellek içinde işlem yapan donanım denenmedi; ona ait süreler hesap ya da yayımlanmış ölçümdür.

| Deneme | Komut, tekrar, yük | Sonuç |
|---|---|---|
| SQL Server'da süzme | `hiz.sql`, 500.000 satır, `MAXDOP 1`, 15 tekrar, %67 | Ortanca 40,1 ms (35,3-45,2), 2,5 GB/s |
| Düz bellek okuma | `bytes.find`, 800 MB, 15 tekrar, %67 | Ortanca 11,2 GB/s (4,6-12,6) |
| Yazıdaki betik | `kur.sql`, `yolda-kac-bayt.sql`; birer koşu | 9,54, 0,22 ve 10,00 kat; eşleştirmede sayı yok |
| Döngüyle eşleştirme | `INNER LOOP JOIN`, tek sorgu | 100 MB'lık tabloda 8.804 MB okunmuş göründü |

**Doğrulanamadı:** SQL Server'ın böyle bir belleği kullanabildiği ve UPMEM'in bugünkü satış durumu. Çok çekirdekli tarama ölçülmedi.

## DB-30: bulgular

**Fikir:** Tanımadığın bir sistemin hızı, en yoğun saatteki iş her kaynağın tavanıyla aynı birimde karşılaştırılarak çalıştırmadan tahmin edilir; tavanı ilk aşılan kaynak hızı belirler.\
**Geçersiz kılan:** İki kaynağın tavanı birbirine çok yakınsa ya da iş başına süre yükle, kilitle, yinelenen isteklerle uzuyorsa kâğıttaki hesap karar veremez; süre yoğun saatte ölçülür.

Sınav problemi seçildi, şartnameye uygun. Adı, sayıları ve çözümü bu belgede durmaz; hepsi yazının kendisinde, künyeleri de onun Kaynakça'sındadır.

| Şartname | Nasıl denetlendi | Sonuç |
|---|---|---|
| Problem yeni bilgi istemez | Okurun 29 yazıdan bildikleri tek listede toplandı; çözüm yolu bu listeyle satır satır karşılaştırıldı | Uygun |
| Konu ve teknoloji önceki yazılarda adıyla geçmez | Tam metinlerde ve özetlerde arama, biri bütün yazılar bittikten sonra | Geçmiyor |
| Gerçek ya da açıkça kurgusal | Gerçek ve belgelenmiş bir sistemden kuruldu; varsayılan her sayı dosyada işaretli | Uygun |
| Yeterli, gereksiz ve yanıltıcı veri | İki bağımsız okur problemi yalnız dosyayla çözdü, üçüncü biri çürütmeye çalıştı | 13 bulguyla yeniden kuruldu |
| Son hâli çözülüyor | Cevap bölümünü görmeyen bir okur sonucu ve darboğazı buldu, önerileri kabul edilen ikinci sırayla dizdi | Uygun |
| Çürütme görevi | Örnek ölçüm benzetimle sınandı | İlk tanım yanlış teşhisi yakalayamıyordu, değişti |

**Ölçümler.** Ölçüm yok, sayılar hesaptır; her varsayım yarıya ve iki katına çıkarılıp darboğazın ve sıralamanın döndüğü yer arandı.

**Doğrulanamadı:** Sınavın insan okurda 40-60 dakikada bitip bitmediği.

## Borçlar

| Yazı | Borç |
|---|---|
| Bütün seri | ○ ile işaretli kaynaklar okunacak; ilk beş yazının dışındaki ✓ kaynakların metni de |
| DB-02 | Gerçek ağ ve şifreli bağlantı denenmedi |
| DB-03 | `Microsoft.Extensions.Http.Resilience` paketi ve .NET Framework'ün bağlantı sınırı denenmedi |
| DB-04 | Bir saatlik pencerenin tamamı ve ikinci makine denenmedi; veritabanının harcadığı işlemci `sys.dm_exec_query_stats` ile ölçülmedi |
| DB-01, DB-05 | .NET 11 ve EF Core 11 ile deneme yok |
| DB-05 | BenchmarkDotNet örneği sakin makinede ve .NET 11'de yeniden koşulacak; bir milyon tur ve yarım saatlik okur süresi denenmedi |
| DB-06 | 20.000 öğelik toplam ve bin öğelik ekleme sakin makinede yeniden koşulacak; yürüyerek ekleme dağınık listede denenmedi |
| DB-07 | Tel gecikmesi 2001 öngörüsüne dayanıyor, güncel bir birincil kaynak aranacak; dağınık, sıralı ve sekiz gezili okuma sakin makinede yinelenmedi |
| DB-08 | `HybridCache` ortak ikinci katmanla (Redis) ve SQL Server'ın saniyelik sayaçları tam sürümde denenecek |
| DB-09 | Fiyatlar Aralık 2026 listesinden, bakımda yeniden hesaplanacak; T-SQL beş dakikalık pencerede ve tam sürüm SQL Server'da koşulacak, S3 aktarım ücreti belgeden okunacak |
| DB-10 | Sunucu toplayıcısı ve DATAS ile süreler ölçülmedi; eski kayıt oranları 215 bayt dolayındaki nesneyle yinelenmedi |
| DB-11 | Yanlış tahminler donanım sayacıyla sayılmadı; ARM64 ve .NET 10 dışındaki sürümler denenmedi |
| DB-12 | Ölçümler boş makinede, ayrıca AMD ve ARM64'te yinelenecek; düz artırımın neden az etkilendiği donanım sayacıyla ölçülecek |
| DB-13 | İyileştirilmiş kilitleme (optimized locking) ve araya ağ giren sunucu denenmedi; EF Core ile hız ölçülmedi |
| DB-14 | Birden çok sunucu ve gerçek ağla deneme yok; haber sayısının sabit tutulduğu karşı deneme sakin makinede yeniden koşulacak |
| DB-15 | On ayrı makineyle ve ortak veritabanından okuyan işçilerle deneme yok; kuyruk sırası denemesi sakin makinede yinelenmedi |
| DB-16 | ASP.NET Core ve gerçek ağla, sırayı SqlClient'ın kendi havuzunda tutan deneme yapılmadı |
| DB-17 | Doluluk ile yanıt süresi ilişkisi HTTP, EF Core ve SQL Server yükünde denenmedi |
| DB-18 | YARP çalıştırılmadı; LeastRequests'in birkaç kopyada listenin başına yığılması gerçek vekille denenecek |
| DB-19 | Gerçek HTTP sunucusu, kopan bağlantı ve standart dayanıklılık işleyicisinin devre kesicisi aynı dalgayla denenecek |
| DB-20 | Uzayan kalıcı bir mesaj kuyruğunun tüketiciyi yavaşlatıp yavaşlatmadığı ölçülecek |
| DB-21 | EF Core'un SaveChanges davranışı ile kilidin yığın boyunca tutulması çalıştırılarak sınanmadı |
| DB-22 | Son sayfa çekişmesi ile `OPTIMIZE_FOR_SEQUENTIAL_KEY` ve hash öneki çok bağlantılı eklemeyle denenmedi; hesapla ölçüm arasındaki %10 farkın nedeni aranacak |
| DB-23 | Geçiş noktası paralel planda ve SQL Server'ın öteki sürümlerinde denenmedi; 4,2 katsayısı için resmî kaynak aranacak |
| DB-24 | Saklanan planın davranışı EF Core sorgusuyla ve belleğe sığmayan bir tabloda denenmedi |
| DB-25 | Gerçek uzak bağlantıda pencerenin büyümesi ve boşta kalınca başa dönmesi ölçülmedi |
| DB-26 | Boş kalan kartın yavaşlaması sunucu kartında ve sakin makinede yinelenmedi; tümleşik, AMD ve Intel kartları denenmedi |
| DB-27 | Gerçek bir işlemci değişimi ve 1 baytlık döngü denenmedi; zincirleme okuma ile düz toplama sakin makinede yinelenmedi |
| DB-28 | Bugünün sunucu çekirdeğinde komut başına enerji için birincil kaynak aranacak; bellek enerjisi, sayacı çalışan bir makinede ölçülecek |
| DB-29 | SQL Server taramasının bellek yolunu doldurup doldurmadığı çok çekirdekle, boş bir makinede ölçülecek |
| DB-30 | Sınavın süresi ve zorluğu okurun kâğıdından öğrenilecek |
