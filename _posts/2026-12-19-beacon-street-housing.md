---
title: "我如何通过美国公开档案，追溯一处房产188年的产权史？"
summary: "从1838年的土地规划，到2019年的165万美元交易。"
date: 2026-12-19 00:00:00 +0800
lang: zh
columns: [harvard]
---

*从1838年的土地规划，到2019年的165万美元交易。*

在美国访学期间，我和另外四位室友在波士顿附近的 Somerville 合租了一栋木房子，地址是 76 Beacon Street，每月房租一共4,075美元。这个价格让我一直有个疑问：房东凭什么收这么多钱？

回国后，我去查了这栋房子的公开档案。从最近一次买卖的合同开始，顺着合同里提到的上一份合同一路往前翻，最早的线索指向1838年画的一张土地规划图。那是188年前，离美国发表《独立宣言》只过去了62年。

## 一、只知道一个地址，能查到什么？

我先打开马萨诸塞州政府的 [MassGIS 官方地籍地图](https://www.mass.gov/info-details/massachusetts-interactive-property-map)，输入地址。

![MassGIS显示76至78 Beacon Street宗地的实际地籍边界](/assets/img/beacon-street-housing/history/massgis-parcel.webp)

*MassGIS 地籍地图截图。蓝绿色区域就是我住过的房子所在的那块地，编号 66_D_4。右侧估值是2025财年的数据。*

地图上能看到这块地的边界、业主、土地面积、建筑面积、房子的登记建造年份，以及最近一次的成交价。

Somerville 市政府的 [房产评估数据库](https://gis.vgsi.com/somervillema/Parcel.aspx?pid=11035) 里，还有2027财年的政府估值：

| 项目 | 数据 |
|---|---:|
| 房产地址 | 76–78 Beacon Street |
| 土地面积（MassGIS显示约0.15英亩） | 约607平方米 |
| 居住面积（2,560平方英尺） | 约238平方米 |
| 登记建造年份 | 1900年 |
| 2019年成交价格 | 165万美元 |
| 土地估值 | 97.19万美元 |
| 房屋及附属设施估值 | 47.54万美元 |
| 2027财年总估值 | 144.73万美元 |

![土地与建筑评估价值占比](/assets/img/beacon-street-housing/value.svg)

*数据来源：Somerville 市政府2027财年房产评估。*

政府给这处房产估值约145万美元，其中土地占了67%，房子本身只占三分之一。换句话说，房租里很大一部分，付的其实是这块地的位置。

这个位置好在哪里，我住的时候就有体会。这里虽然属于 Somerville，但走路15分钟左右就能到剑桥的工位、地铁站和大超市，不买车也能把学习、工作和生活安排妥当。

<figure class="map" data-map="/assets/data/somerville-fifteen-minute-life.geojson">
<img src="/assets/img/2026-12-11-somerville-fifteen-minute-life/02-hm-1.webp" alt="十五分钟步行范围（半径880米）和五十分钟公共交通范围（半径6.8公里）的卫星地图">
<figcaption>内圈是15分钟步行范围（半径880米），外圈是50分钟公共交通范围（半径6.8公里）。<a href="/assets/data/somerville-fifteen-minute-life.kml" download>下载 KML 文件</a>，可用 Google Earth 打开。</figcaption>
</figure>

附近有大学、工作机会、公共交通和生活配套，这些都是这片街区地价高的原因。

### 100年间，这栋房子的成交价变了多少？

根据我找到的历史交易记录，这栋房子在1919年卖了4,500美元，1971年卖了3.1万美元，2019年则卖到了165万美元。

![76–78 Beacon Street 1919年、1971年和2019年的房产成交价格比较](/assets/img/beacon-street-housing/history/sale-prices.svg)

*数据来源：三次房产转让契约。100年间的名义成交价格约为原来的367倍，1971年至2019年约为原来的53倍，均未扣除通货膨胀，也不代表扣除维修、税费等成本后的投资回报。图中只显示已经核实的成交记录，不代表逐年的房价。*

如果继续往前追溯，1870年，这栋房子所在的土地仅以1,326美元成交。当时的交易标的是土地，不能直接与后来的房屋成交价格相比。

这些数字究竟是怎么查到的？这就要从美国的房产登记制度说起了。

## 二、从2019年的165万美元交易开始往回查

在美国买卖房子，除了成交价，还会留下一份叫作 Deed 的文件，可以理解为房产的“转让合同”。这份合同要交到政府的土地登记处存档。

在 [Massachusetts Land Records](https://www.masslandrecords.com/) 网站上选择 Middlesex South 登记区，再输入卷号（Book）和页码（Page），就能调出对应的合同原件。

地籍地图上显示的最新一份合同是 **Book 72267, Page 131**。

![2019年房产转让契约](/assets/img/beacon-street-housing/history/2019-deed.webp)

*2019年2月26日登记的转让合同，Book 72267, Page 131。价格、买方公司、76–78号门牌和地块边界都在这一页上。*

卖方是一个家族信托（Stella K.C. Shen 2015 Trust），由受托人代为签字；买方是一家叫 **76-82 Beacon Street, LLC** 的公司，价格1,650,000美元，卖的是76–78号这块地和上面的房子。

关键在于，合同里还写着“这处房产是从哪份合同得来的”（Title Reference），并给出了上一份合同的卷号和页码。顺着这个线索往前找，就像顺着一篇论文的参考文献，一篇一篇往前追。

## 三、1971年，这栋房子卖了3.1万美元

往前一份，是1971年7月23日登记的合同。

![1971年房屋交易契约](/assets/img/beacon-street-housing/history/1971-deed.webp)

*Book 12041, Page 482。价格31,000美元，门牌76–78 Beacon Street。*

卖方是 Sara Gertrude Pacheco，买方是 Thomas B. C. Shen 和 Stella Shen 夫妇，价格31,000美元。

从1971年的3.1万美元到2019年的165万美元，48年里账面价格涨了约53倍。

再往前，还能查到1961年和1950年的产权变更。

![1950年房产共同持有契约](/assets/img/beacon-street-housing/history/1950-deed.webp)

*Book 7602, Page 416。1950年，这处房产被登记为母女二人共同所有，合同上的金额不到100美元，只是象征性的。*

所以，这些档案记下的不只是房价，还有房子在买卖、家人之间过户、放进信托等不同方式下怎样换了主人。

## 四、1919年，房子卖了4,500美元，还贷了款

继续往前，我找到了1919年6月23日签的一份合同。

![1919年76至78 Beacon Street房屋转让契约](/assets/img/beacon-street-housing/history/1919-deed.webp)

*Book 4268, Page 240。合同写明了76和78号门牌，价格4,500美元。*

卖方是 Carrie Melissa Weitze，她作为 Robert Weitze 的遗产执行人出售这处房产；买方是 Corey M. Elliott，价格4,500美元。

紧挨着的下一页，是买方办理的房贷。

![1919年抵押贷款契约](/assets/img/beacon-street-housing/history/1919-mortgage.webp)

*Book 4268, Page 241。贷款3,000美元，每月还28.75美元。*

一百多年前买下这栋房子的人借了多少钱、每月还多少，今天仍然能一笔一笔查到。

1919年的合同已经写明地上有房子，和评估数据库里登记的1900年建造年份对得上。

## 五、1870年，这块地的形状定了下来

1919年的合同又提到了一份1870年7月9日的土地转让合同，**Book 1125, Page 366**。

![1870年土地转让契约](/assets/img/beacon-street-housing/history/1870-deed.webp)

*1870年合同原件，Book 1125, Page 366。写有1,326美元的价格和地块四边的边界。*

Charles B. Rice 把这块地卖给了 Robert Weitze，价格1,326美元。

这份合同对地块形状写得很清楚：沿 Beacon Street 的一边宽51英尺，往里深130英尺，面积约6,630平方英尺，约合616平方米，和今天地籍地图上的约607平方米基本一致。

之后1919年、1971年、2019年的合同，用的都是同一套边界和尺寸描述。今天这块地的形状，最晚在1870年就已经定下来了。

## 六、再往前：1838年的土地规划图

1870年的合同引用了1866年的一份合同（Book 964, Page 210）。再往前，是1862年的合同（Book 882, Page 308）：价格2,300美元，其中1,300美元是买方接手的、上一任业主还没还完的贷款。那时这块地约13,000平方英尺，差不多是今天的两倍。这份合同又把我引向了19世纪50年代。

![1862年的土地契约以及对更早契约的引用](/assets/img/beacon-street-housing/history/1862-deed.webp)

*Book 882, Page 308。价格、接手的贷款、地块边界，以及对更早一份合同 Book 696, Page 321 的引用，都在这一页上。*

这份更早的合同大约签于1854年（Book 696, Page 321），价格910美元，卖的是那块约13,000平方英尺的大地块。今天的这块地，就是后来从它分出来的。

![1854年土地转让契约手写档案](/assets/img/beacon-street-housing/history/1854-deed.webp)

*Book 696, Page 321。这份手写合同记下了上一份贷款合同的卷号和页码，也提到了一张1838年的土地规划图。*

顺着它，我找到了1849年的一笔800美元贷款，Book 557, Pages 401–402。

![1849年土地抵押契约及1838年规划图线索](/assets/img/beacon-street-housing/history/1849-mortgage.webp)

*Book 557, Page 402。页面上半部分是地块边界和1838年规划图的出处，下半部分是800美元的贷款条款。*

其中有一段手写文字，说这块地是 **Lot No. 1（1号地块）**，出自测量师 **Alexander Wadsworth 在1838年7月画的一张土地规划图**。

这张1838年的原图我还没有找到，目前是通过1849年和约1854年这两份合同知道它的存在。

把这些节点放在一起，点击年份可以查看每一份档案：

<figure class="timeline" data-timeline aria-label="76–78 Beacon Street 产权链时间线">
<ol class="tl-list">
<li class="tl-item" data-kind="note">
<p class="tl-head"><span class="tl-year">1838</span><span class="tl-what">土地规划图</span><span class="tl-amount">—</span></p>
<div class="tl-detail">
<p>测量师 Alexander Wadsworth 在1838年7月画的一张土地规划图，这块地在图上是 Lot No. 1（1号地块）。</p>
<p>原图还没有找到，目前是通过1849年和约1854年两份合同知道它的存在。</p>
</div>
</li>
<li class="tl-item">
<p class="tl-head"><span class="tl-year">1849</span><span class="tl-what">大地块的贷款</span><span class="tl-amount">800美元</span></p>
<div class="tl-detail">
<p>一笔以这块地作抵押的800美元借款。页面上半部分写着“Lot No. 1”和1838年规划图的出处。</p>
<p class="tl-ref">Book 557 / Page 401–402　·　指向：1838年规划图</p>
<img src="/assets/img/beacon-street-housing/history/1849-mortgage.webp" alt="1849年土地抵押合同手写原件" loading="lazy">
</div>
</li>
<li class="tl-item">
<p class="tl-head"><span class="tl-year">约1854</span><span class="tl-what">大地块转让</span><span class="tl-amount">910美元</span></p>
<div class="tl-detail">
<p>转让一块约13,000平方英尺的大地块，差不多是今天这块地的两倍。今天的这块地，后来就是从它分出来的。</p>
<p class="tl-ref">Book 696 / Page 321　·　指向：1849年贷款合同、1838年规划图</p>
<img src="/assets/img/beacon-street-housing/history/1854-deed.webp" alt="约1854年土地转让合同手写原件" loading="lazy">
</div>
</li>
<li class="tl-item">
<p class="tl-head"><span class="tl-year">1862</span><span class="tl-what">大地块转让</span><span class="tl-amount">2,300美元</span></p>
<div class="tl-detail">
<p>价格2,300美元，其中1,300美元是买方接手的、上一任业主还没还完的贷款。地块仍是约13,000平方英尺。</p>
<p class="tl-ref">Book 882 / Page 308　·　指向：Book 696 / Page 321（约1854年）</p>
<img src="/assets/img/beacon-street-housing/history/1862-deed.webp" alt="1862年土地转让合同原件" loading="lazy">
</div>
</li>
<li class="tl-item">
<p class="tl-head"><span class="tl-year">1870</span><span class="tl-what">分出来的这块地</span><span class="tl-amount">1,326美元</span></p>
<div class="tl-detail">
<p>Charles B. Rice 卖给 Robert Weitze。沿街宽51英尺、往里深130英尺，约6,630平方英尺。之后一百五十年的合同都沿用这套尺寸。</p>
<p class="tl-ref">Book 1125 / Page 366–367　·　指向：Book 964 / Page 210（1866年）</p>
<img src="/assets/img/beacon-street-housing/history/1870-deed.webp" alt="1870年土地转让合同原件" loading="lazy">
</div>
</li>
<li class="tl-item" data-kind="note">
<p class="tl-head"><span class="tl-year">1900</span><span class="tl-what">房子的登记建造年份</span><span class="tl-amount">—</span></p>
<div class="tl-detail">
<p>这一年份来自 Somerville 市政府的房产评估数据库，不是一份合同。1919年的合同已经写明地上有房子，两者对得上。</p>
</div>
</li>
<li class="tl-item">
<p class="tl-head"><span class="tl-year">1919</span><span class="tl-what">连房带地转让</span><span class="tl-amount">4,500美元</span></p>
<div class="tl-detail">
<p>Robert Weitze 的遗产执行人 Carrie Melissa Weitze 卖给 Corey M. Elliott。下一页是买方的房贷：借3,000美元，每月还28.75美元。</p>
<p class="tl-ref">Book 4268 / Page 240–241　·　指向：Book 1125 / Page 366（1870年）</p>
<img src="/assets/img/beacon-street-housing/history/1919-deed.webp" alt="1919年房屋转让合同原件" loading="lazy">
</div>
</li>
<li class="tl-item">
<p class="tl-head"><span class="tl-year">1950</span><span class="tl-what">母女共同所有</span><span class="tl-amount">象征性金额</span></p>
<div class="tl-detail">
<p>房产登记为母女二人共同所有，合同上的金额不到100美元，是家人之间的过户，不是市场买卖。</p>
<p class="tl-ref">Book 7602 / Page 416–417</p>
<img src="/assets/img/beacon-street-housing/history/1950-deed.webp" alt="1950年母女共同持有合同原件" loading="lazy">
</div>
</li>
<li class="tl-item">
<p class="tl-head"><span class="tl-year">1971</span><span class="tl-what">一对夫妻买入</span><span class="tl-amount">31,000美元</span></p>
<div class="tl-detail">
<p>Sara Gertrude Pacheco 卖给 Thomas B. C. Shen 和 Stella Shen 夫妇。</p>
<p class="tl-ref">Book 12041 / Page 482　·　指向：Book 9749 / Page 528–529（1961年）</p>
<img src="/assets/img/beacon-street-housing/history/1971-deed.webp" alt="1971年房屋转让合同原件" loading="lazy">
</div>
</li>
<li class="tl-item" data-default>
<p class="tl-head"><span class="tl-year">2019</span><span class="tl-what">家族信托卖给一家公司</span><span class="tl-amount">1,650,000美元</span></p>
<div class="tl-detail">
<p>Stella K.C. Shen 2015 Trust 的受托人卖给 76-82 Beacon Street, LLC。追溯从这一份开始。</p>
<p class="tl-ref">Book 72267 / Page 131–132</p>
<img src="/assets/img/beacon-street-housing/history/2019-deed.webp" alt="2019年房产转让合同原件" loading="lazy">
</div>
</li>
</ol>
<figcaption>金额都是按当年美元计算。每个节点买卖的东西并不相同：有分割前的大地块，有分割后的土地，有连房带地，也有贷款。空心圆点不是合同。</figcaption>
</figure>

## 七、我的房东到底是谁？

2019年的买方不是一个人，而是一家公司。

2025年，波士顿大都会地区规划委员会（MAPC）发布了一份研究房地产投资者的报告，[Homes for Profit](https://www.mapc.org/wp-content/uploads/2025/10/Homes-for-Profit-Phase-2-Final-White-Paper-2025.pdf)（第二阶段）。

报告第2页举的例子，正是我住过的这栋76–78 Beacon Street双户住宅。报告用的是78号门牌，但成交日期、165万美元的价格和买方公司名称，都和上面那份合同一致。

如果只按公司名字统计，76-82 Beacon Street LLC 在交易数据里只买过这一处房子，看上去像个小房东。

研究人员又查了公司注册文件，通过共同的实际受益人等信息，把一批表面上互不相干的公司连了起来。结果发现，这家公司属于一个由34家关联公司组成的投资网络。2001年到2022年，这个网络一共买入了111处房产，总成交金额约1.547亿美元。

![关联房地产投资企业网络概念示意图](/assets/img/beacon-street-housing/network.svg)

*根据MAPC报告中的数字画的示意图，不是报告里真实的公司关系图。*

看上去只有一栋房子的房东，背后是一个大得多的投资网络。这也说明，只看产权登记上的公司名字，很难看清房子到底集中在谁手里。

## 八、为什么美国的这些信息是公开的？

能把一块地近两百年的历史查出来，靠的是美国的房产登记制度和地方税收制度。

**第一，公开登记是为了保护产权和交易安全。**

在马萨诸塞州，房产转让、贷款抵押这些合同都会在土地登记处（Registry of Deeds）存档，任何人都能查。按照[马萨诸塞州普通法第183章第4节](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleI/Chapter183/Section4)，没有登记的房产转让，对不知情的其他人不生效。

买房的人除了看房，还得确认卖方有没有权利卖、房子上有没有没还清的贷款或其他负担。登记公开了，这些事情才查得到，银行放贷和产权保险也才能正常运作。

**第二，成交价格必须写进合同。**

[第183章第6节](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleI/Chapter183/Section6)规定，交去登记的合同要写明买方信息和全部成交金额；如果不是用钱支付，也要写明用的是什么。

所以我能直接从合同里读到1919年的4,500美元和2019年的165万美元，而家人之间的过户只写一个象征性的金额。

**第三，房产税需要估值透明。**

美国地方政府按房产估值和税率收房产税。估值公开了，房主可以检查自家房子有没有被估高，大家也能互相比较。在马萨诸塞州，对估值或税额不服的业主，可以依据[第59章第59节](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIX/Chapter59/Section59)申请减免。

**第四，公共记录法保障了查询的权利。**

[马萨诸塞州公共记录法](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleX/Chapter66/Section10)规定了公众如何获取政府记录，同时为隐私等情况留了例外。土地登记资料经过多年整理、扫描和上网，今天在地球另一端也能查。

---

**查询入口与档案索引**

- [MassGIS 马萨诸塞州官方地籍地图](https://www.mass.gov/info-details/massachusetts-interactive-property-map)
- [Somerville 房产评估档案（76–78 Beacon Street）](https://gis.vgsi.com/somervillema/Parcel.aspx?pid=11035)
- [Massachusetts Land Records（选择 Middlesex South）](https://www.masslandrecords.com/)
- [马萨诸塞州官方房产档案查询指南](https://www.mass.gov/news/finding-your-property-records)
- [MAPC：《Homes for Profit》第二阶段研究报告（2025）](https://www.urban.org/sites/default/files/2025-10/Homes-for-Profit-Phase-2-Final-White-Paper-2025.pdf)

主要历史档案卷页：

| 年份 | Book / Page |
|---|---|
| 1849 | 557 / 401–402 |
| 约1854 | 696 / 321 |
| 1862 | 882 / 308 |
| 1866 | 964 / 210（1870年合同引用） |
| 1870 | 1125 / 366–367 |
| 1919 | 4268 / 240–241 |
| 1950 | 7602 / 416–417 |
| 1961 | 9749 / 528–529（1971年合同引用） |
| 1971 | 12041 / 482 |
| 2019 | 72267 / 131–132 |
