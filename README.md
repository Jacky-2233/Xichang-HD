# Xichang HD · 西昌高清发射场

**Kerbal Space Program 1.12.5**　/　Sol Real　/　Kerbal Konstructs　/　KIU KCLV

[下载 8.2.1 / Download ZIP](https://github.com/Jacky-2233/Xichang-HD/releases/download/v8.2.1/XichangHD-8.2.1.zip)　·　[SpaceDock](https://spacedock.info/mod/5041/Xichang%20HD)　·　[交互图册 / Gallery](https://jacky-2233.github.io/Xichang-HD/)　·　[8.2.0 实机演示 / Gameplay](https://github.com/Jacky-2233/Xichang-HD/releases/download/v8.2.0/XichangHD-8.2.0-Gameplay.mp4)　·　[Installation](INSTALL.txt)　·　[English](#english)

![西昌二号工位全景，左侧为固定钢架，右侧为活动勤务塔，远处为三号工位](docs/media/valley.jpg)

*Blender 效果图。KIU 样箭仅作比例参考。 · Blender render with a KIU vehicle for scale.*

## 在 KK 里认工位 · Base Manager

在装配间（VAB）打开 **Kerbal Konstructs**，选择站点后看 **Base Manager** 上方的预览图。二号位右侧有蓝白活动塔，三号位顶部有红色吊车。点击下图可查看对应的游戏界面。

| 二号工位 · Xichang HD 2 | 三号工位 · Xichang HD |
| --- | --- |
| [![二号位的钢架和蓝白活动塔](GameData/XichangHD/XSLC2Site.png)](docs/media/kk2.png) | [![三号位的红色塔吊](GameData/XichangHD/XSLC3Site.png)](docs/media/kk3.png) |

*两张图由本项目的 Blender 场景渲染，KIU 样箭用于对照比例。 · These renders use a KIU vehicle for scale. Select either preview to see it in KSP.*

| 工位 · Pad | KK 站名 · Launch site | 发射前 · Before staging |
| --- | --- | --- |
| 2 | **Xichang HD 2** | 初始已让开。若演示过动画，先退开活动塔，收回平台和红臂。 · Starts clear. Park the tower and fold back the galleries and arms after a demo. |
| 3 | **Xichang HD** | 依次操作 DECKS、ARMS 和 CRANE，让开起飞通道。 · Open the decks, retract the arms and turn the crane clear. |

| 二号位 · Pad 2 | 三号位 · Pad 3 |
| --- | --- |
| ![二号工位发射实测](docs/media/launch2.jpg) | ![三号工位发射实测](docs/media/launch3.jpg) |

*实尺 Sol 中的测试船，两处均使用 KIU 灯光发射架。 · KSP flight captures on real-scale Sol with the lighted KIU base.*

## 安装

1. 预先安装 [ModuleManager](https://github.com/sarbian/ModuleManager/releases)、[实尺 Sol](https://github.com/RSS-Reborn/Sol-Configs/wiki)、[Kerbal Konstructs](https://github.com/KSP-RO/Kerbal-Konstructs/releases)、[KIU 中国运载火箭包 KCLV](https://spacedock.info/mod/3143) 及相应依赖。请使用实尺配置。可选装 [Textures Unlimited](https://github.com/KSPModStewards/TexturesUnlimited/releases) 获得金属度和光滑度效果。
2. 关闭游戏，备份并移走旧的 `XichangHD`。下载发行页的 `XichangHD-8.2.1.zip`，将其中的 `GameData` 合并到游戏根目录。确认能找到 `GameData/XichangHD/XSLCArtPad.mu`。
3. 在装配间的结构分类搜索 **XSLC**。带灯的 **XSLC-2/3** 发射架已引用 KIU 圆台，只需安装一个底座。它的 4 盏工作灯由部件菜单或灯光动作组控制。

## 六个开关 · Controls

黑色控制柜分别在二号工位圆台外侧的轨道旁和三号工位圆台楼梯右侧。退出 KK 编辑模式后点击英文按键，等动作结束后再点一次即可反向。两台共用状态，分级时不会自动收回。46 盏场区灯随日落自动开启。

![KSP 中的六键操作柜](docs/media/panel.jpg)

| 按键 | 功能 | Action | 时间 |
| --- | --- | --- | --- |
| DECKS | 联动三号塔内、外平台 | Move both layers of Pad 3 platforms | 6 s |
| ARMS | 收放三号塔红色桁架臂 | Swing the Pad 3 truss arms | 3 s |
| CRANE | 转开三号塔顶吊车 | Turn the roof crane | 5 s |
| TOWER 2 | 沿轨道平移活动塔及桥架 | Move the mobile tower and bridge | 8 s |
| SWING 2 | 联动五对回转平台和九层红臂 | Pivot five gallery pairs and nine levels of arms | 9 s |
| HOIST 2 | 升降吊钩并移动小车 | Lift the hook and move the trolley | 6 s |

| 平台退回塔侧 · Parked | 平台合拢 · Closed |
| --- | --- |
| ![回转前](docs/media/open.jpg) | ![回转后](docs/media/closed.jpg) |

*同机位 KSP + TU 游戏截图。 · Same in-engine camera with Textures Unlimited.*

## English

Launch from **Xichang HD 2** for Pad 2 or **Xichang HD** for Pad 3 in the Kerbal Konstructs VAB menu. In **Base Manager**, look for the blue and white mobile tower at Pad 2 and the red roof crane at Pad 3. [View the two panels](https://jacky-2233.github.io/Xichang-HD/?lang=en#pads). Both sites have independent spawn points. The moving tower carries a working bridge crane. The assembly hall, roads and wooded hills share a valley with both pads. At dusk, 46 automatic lights illuminate the site.

Install KSP 1.12.5, ModuleManager, real-scale Sol, Kerbal Konstructs, KIU KCLV and their dependencies first. Textures Unlimited is optional. Close the game, back up any previous XichangHD installation and merge the release ZIP’s **GameData** folder into the game root. See [INSTALL.txt](INSTALL.txt) for links and troubleshooting.

Search **XSLC** under Structural for the lighted deck. The part already references the KIU launch base. Use the Lights action group or the part menu to toggle its four work lights. The 46 site lights follow the day and night cycle.

The black cabinets stand beside the outer rail at Pad 2 and just to the right of the green stairs at Pad 3. They share the same six controls. Leave KK edit mode, then click a label. Wait for motion to finish before reversing it. The controls are independent of staging.

## 适用范围 · Scope

- KK 场景按 Sol 的山谷地形选址，距默认参照点西北约 48 游戏公里。KSCSwitcher 原条目保持不变。布局、隐蔽结构和动作节奏为游戏适配。
- 两个工位均已实测原版探测器和固推的点火、离台与越塔，包括 KIU 灯光发射架的分离。未逐一验证每款 KIU 火箭、完整入轨、其他行星比例或 EVE 体积云。三号塔的部分动画和细部为视觉效果。
- The site uses a valley about 48 game kilometres northwest of Sol’s reference position. The original KSCSwitcher entry stays in place. Scenery, motion timing and hidden components are artistic approximations.
- A stock probe and booster cleared both towers, including tests with the KIU lighted deck. Individual KIU designs, orbital flight, different planet scales and EVE clouds remain unverified. Some Pad 3 moving parts and fine scenery are visual only.

## 来源与许可 · Credits

[实测记录 / Flight checks](TESTS.md)　·　[来源与署名 / Credits](CREDITS.md)　·　[许可 / License](LICENSE.txt)　·　[版本变化 / Changes](CHANGELOG.md)　·　[反馈 / Issues](https://github.com/Jacky-2233/Xichang-HD/issues)

Jacky / Jacky-2233 · AI 辅助制作。原创部分保留所有权利。KIU 适配配置采用 CC BY-NC-SA 4.0，Poly Haven 素材为 CC0。模组、游戏本体与标识权利归各自权利人所有。

AI-assisted project. Original work is all rights reserved, with the exceptions set out in [LICENSE.txt](LICENSE.txt). KIU compatibility configuration is CC BY-NC-SA 4.0. Poly Haven assets are CC0. No third-party game libraries, save files or offline reference vehicles are bundled.
