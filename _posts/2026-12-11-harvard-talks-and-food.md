---
title: "在哈佛听讲座，也能顺便吃顿饭"
summary: "从校园活动里的免费餐食说起，记录我如何发现讲座餐点，并开发 CrimsonEats 整理未来一周的活动。"
date: 2026-12-11 00:55:00 +0800
lang: zh
columns: [harvard]
---

在哈佛这一年，我发现参加讲座有时不只有学术收获：一些公开活动会提供午餐、茶点，节日聚会也会准备餐食。对学生来说，这些活动让人能一边听感兴趣的话题，一边解决一顿饭。

![学院活动餐](../assets/img/2026-12-11-harvard-talks-and-food/05-p34-2.webp)
*学院活动餐*

![节日餐会](../assets/img/2026-12-11-harvard-talks-and-food/05-p34-3.webp)
*节日餐会*

但要找到这样的活动并不总是方便。餐食信息散落在不同学院和研究中心的活动日历里，得逐个查看活动时间、地点和说明。我一开始靠手动翻校园日历来找，后来意识到，如果能把近期可能提供餐食的活动集中起来，就省事多了。

![哈佛食物日历](../assets/img/2026-12-11-harvard-talks-and-food/05-p34-4.webp)
*查找活动时会用到的日历*

于是我做了 [CrimsonEats](https://github.com/thetaaaaa/CrimsonEats)，把这件事自动化。它每天检查哈佛法学院、费正清中国研究中心和定量社会科学研究所的公开活动日历，整理未来 7 天内可能提供餐食的活动，并自动更新项目页面。这样想找活动时，不必再挨个翻好几个网站。

![CrimsonEats 活动列表与日历订阅入口](../assets/img/2026-12-11-harvard-talks-and-food/05-p34-5.png)
*CrimsonEats 页面会列出未来一周的活动，并提供日历订阅链接*

除了直接查看 [CrimsonEats 的活动列表](https://github.com/thetaaaaa/CrimsonEats)，还可以把活动加进自己的日历。项目会生成一个可订阅的 [ICS 日历](https://raw.githubusercontent.com/thetaaaaa/CrimsonEats/main/events.ics)：在 Outlook 里选择从 Internet 添加日历，粘贴这个链接并订阅，之后就能在日历中查看活动时间、地点和原始活动页面。

这个项目汇总的是公开活动信息，不是哈佛官方服务，覆盖范围也限于目前监测的几个日历。活动安排或餐食信息可能变化，参加前最好点开原始活动页面确认时间、地点和参与要求。

参加晚间活动时，回程也可以提前安排。我在哈佛期间记下的夜间按需接驳车运营时段是晚上 7 点到凌晨 3 点。

![夜间接驳车](../assets/img/2026-12-11-harvard-talks-and-food/05-p34-6.webp)
*夜间接驳车*
