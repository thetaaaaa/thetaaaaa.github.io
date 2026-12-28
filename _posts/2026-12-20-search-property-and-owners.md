---
title: "在美国，知道一个门牌号就能查房主？知道姓名又能查房产？"
summary: "一套能够双向查询的房地产登记系统。"
date: 2026-12-19 16:05:00 +0000
lang: zh
columns: [harvard]
---

如果只知道美国一栋房子的门牌号，能查到哪些信息？反过来，只知道一个人或一家公司的名字，能不能查到它曾经购买或者出售过的房产？

我用自己在 Somerville 的住址 78 Beacon Street 做了一次实验。先打开马萨诸塞州政府的 [MassGIS 地籍地图介绍页](https://www.mass.gov/info-details/massachusetts-interactive-property-map)，点击页面正文里的 **Massachusetts Interactive Property Map** 链接进入地图。

![Mass.gov 的 Massachusetts Interactive Property Map 介绍页，正文中有进入地图的链接](/assets/img/beacon-street-housing/history/massgis-property-map-entry.png)

进入地图后，找到这处房产所在的地块，就能看到地块边界、建筑年份、产权人和最近一次成交价格。

![真实查询截图：宗地66_D_4；右侧列有登记业主、面积、评估年份及最近成交信息。](/assets/img/beacon-street-housing/history/massgis-parcel.webp)

*真实查询截图：宗地66_D_4；右侧列有登记业主、面积、评估年份及最近成交信息。*

地图显示2019年买下这处房产的是76-82 Beacon Street LLC。为了核实，我又打开Massachusetts Land Records，选择房产所在地对应的Middlesex South土地登记区，通过卷号72267和页码131调出了原始地契。上面写得很清楚：买方确实是这家公司，交易价格是165万美元，而转让的标的是76–78号，并不是公司名字所包含的所有门牌。

![2019年真实地契，Book 72267, Page 131。可查看受让公司、165万美元对价与76–78号的土地界址。](/assets/img/beacon-street-housing/history/2019-deed.webp)

*2019年真实地契，Book 72267, Page 131。可查看受让公司、165万美元对价与76–78号的土地界址。*

## 反过来，知道名字能找房产吗？

可以查名字参与过的公开登记记录。在马萨诸塞州，各登记区会按照案件中的当事人建立索引。普通买卖契约里，Grantor是权利转让方，通常是卖家；Grantee是权利受让方，通常是买家。选择相应登记区，在姓名索引中输入自然人或企业名称，就可以检索以该名称登记的相关文件。

比如上面这家公司，可以用它的完整法人名称查找相关记录；找到一份契约，再核对里面的房产地址、签署日期、交易角色和其他信息，就能知道这笔记录究竟是什么。

![依据马萨诸塞州官方查询指南及登记索引说明绘制。](/assets/img/beacon-street-housing/series/02-search-property-and-owners-figure-8.webp)

*依据马萨诸塞州官方查询指南及登记索引说明绘制。*

不过，查到某个名字不代表这个人现在仍持有该房产，也不能确定是谁实际住在里面。重名、不同登记区、公司或信托持有、登记资料更新不及时，都可能造成遗漏或误认。查房产产权和查一个人的住址，是两回事。

## 为什么要让这些信息公开？

想象一下，如果你要买房，除了价格，你首先得弄清楚卖方有没有出售权、房产是否有未解除的抵押贷款、是否存在其他权利限制。银行决定能不能给你贷款，也需要核查类似的信息。

马萨诸塞州的土地登记系统共有21个登记区。登记对许多产权转让的第三方效力非常重要；州法还要求提交登记的契约载明受让人及交易的完整对价，或者说明非货币对价的性质。因此，我可以在2019年的契约里查到165万美元，也可以在100年前的文件里读到当时的房价。

这套系统公开的是与房地产权利和交易相关的记录，其目的是让买卖双方、贷款机构和其他权利人能够核实信息。它并不是一个能查询所有个人财产和居住情况的全国数据库。美国各州具体规则也不完全相同。

房产登记的公开制度，实际是在解决一个很现实的问题：如何让互不认识的人，愿意放心地进行金额巨大的财产交易。

---

**材料与资料来源：**

- [马萨诸塞州官方查询指南：名称、地址、卷页与注册土地](https://www.mass.gov/news/finding-your-property-records)
- [Massachusetts Land Records 土地登记查询入口](https://www.masslandrecords.com/)
- [州政府估价管理手册：产权登记与当事人索引](https://www.mass.gov/doc/chapter-1-assessment-administration/download)
- [马萨诸塞州普通法第183章第4节：登记的第三方效力](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleI/Chapter183/Section4)
- [第183章第6节：契约交易对价等字段](https://malegislature.gov/Laws/GeneralLaws/PartII/TitleI/Chapter183/Section6)
- [原始契约：Book 72267, Pages 131–132](https://www.masslandrecords.com/)
- [完整188年产权史调查](https://litaolin.com/2026/beacon-street-housing/)

---

**同系列文章**

- [为什么美国一栋百年木房子，能卖到165万美元？](/2026/why-old-house-expensive/)
- [100年前卖4500美元，100年后卖165万美元：房价究竟涨了多少？](/2026/century-of-house-prices/)
- [原来美国的房产契约也有“参考文献”？](/2026/deed-references/)
- [我的美国房东背后，竟然是一个买过111处房产的投资网络](/2026/corporate-property-network/)
