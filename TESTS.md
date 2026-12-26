# Xichang HD 8.2.0 · 实测记录 / Flight checks

**Kerbal Space Program 1.12.5** · Kerbal Konstructs 1.12.3.0 · Sol Real · Windows

通过 VAB 的 KK 选址接口依次切换两个站点，在真实飞行场景中加载原版小型探测器与 BACC 固推。带圆台的两次使用本地 KIU 模型与 XSLC-2/3 灯光发射架。测试用 KSP 标准分级启动，记录飞行器高度变化。结束时，探测器与发动机均保持连接，载具状态为 FLYING。

The local test harness switched KK selections in the VAB, then loaded a stock probe and BACC booster in flight. Two runs used the XSLC-2/3 clamp with the installed KIU model. KSP staging initiated liftoff. At the end of each run the probe and booster were intact, the flight state was FLYING and no clamp remained on the flying vessel.

| KK 站名 · Site | 圆台 · Deck | 相对升高 · Rise | 垂直速度 · Vertical speed | 按键射线 · Panel hits |
| --- | --- | --- | --- | --- |
| Xichang HD 2 | XSLC-2/3 | 186.61 m | 96.66 m/s | 54 / 54 |
| Xichang HD | XSLC-2/3 | 186.61 m | 96.66 m/s | 54 / 54 |
| Xichang HD 2 | — | 186.58 m | 96.65 m/s | 54 / 54 |
| Xichang HD | — | 186.59 m | 96.65 m/s | 54 / 54 |

升高数值是越过 185 米后第一次采样的相对高度。它不代表最大高度。按钮结果是从三个角度向六个键的不同位置发射检测射线，统计首先命中正确按键的次数。自动化通过游戏消息触发相同开关。

Rise is the change in altitude at the first sample above 185 m. It is an early ascent check. The panel tests cast rays at three points on each key from three directions and verified the first object hit. A local harness separately triggered the game’s switch messages.

## 地面与动画 / Ground checks

- 在两个控制柜交替操作 6 个开关，正向和返回均完成。两处合计 540 次原生场景射线命中测试通过。

  Six shared controls cycled in both directions from opposite cabinets. A separate in-engine scene passed all 540 first-hit checks.
- 检查二号位 90 个平台碰撞盒的 161 个姿态，覆盖 202,860 组平台与结构、644,805 组平台间碰撞对。独立的 Blender 表面检查采样 81 个姿态，1,620 对红臂和回转平台网格未检出相交。

  The 161 sampled poses covered 90 moving boxes, 202,860 structure comparisons and 644,805 panel pairs. Blender found no service-arm intersections with the galleries across 1,620 mesh pairs at 81 sampled poses.
- 575 个带法线的网格分别检查了 KSP 原生材质和可选 TU 材质。昼夜自动照明覆盖 46 盏灯，圆台另有 4 盏手动灯，并检查夜间读档。

  575 normal-mapped meshes were checked with the native KSP shaders and with TU. Tests also covered 46 automatic lights, four manual deck lights and a nighttime save reload.

## 范围 / Scope

独立测试副本只带所需的 KIU 资源，未加载 EVE。没有逐一测试所有 KIU 构型、完整入轨、其他行星比例或大型整合包。远景和部分机械细节只作视觉展示。安装包不含飞船、测试工具或存档。

The isolated install used the KIU assets needed for the tests. EVE, other planet scales, full mod collections, specific KIU rocket stacks and complete orbital missions were outside these checks. Some moving details and distant scenery are visual only. No test tools, craft files or saves are shipped.

**ZIP SHA-256** · `1ed76c2f18cdd341e5c89f6335219d6c699acc576e8033b4e3f036f265261949`
