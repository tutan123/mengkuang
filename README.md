# 重回湘锰 · 鹤岭镇

[在线进入游戏](https://tutan123.github.io/mengkuang/)　[锰矿公交站](https://tutan123.github.io/mengkuang/#view-bus11)　[合力办公楼](https://tutan123.github.io/mengkuang/#view-officeH11)　[焦化厂运料廊](https://tutan123.github.io/mengkuang/#view-belt11)

在锰矿站按 K 候车和上车，C 切换视角，途中按 K 预约下一站下车。三站区间经过鹤岭大厦，至运输部可乘返程车。路线与站位用于游戏体验，部分位置为推定。

一个面向浏览器的湘潭锰矿及鹤岭镇室外漫游项目。可以沿街行走或骑车，从广场和家属院进入老街，换到空中查看轨道、厂区和校舍，也可以在广场投篮、在学校练习点球。

## 街巷漫游

[药房街角](https://tutan123.github.io/mengkuang/#view-stroll15)　[大厦外休息点](https://tutan123.github.io/mengkuang/#view-verge15)　[院落长椅](https://tutan123.github.io/mengkuang/#view-rest15)

九组人物、七款车型、长椅、分类桶、雨伞与鸽子由 Manhattan 公开版本的素材适配。按 C 切换视角，切换晴雨可观察街上的变化。行人、车牌和休息点布置含创作推演，出处见 [素材与许可](NOTICES.md)。

## 骑行与地图

[主街骑行](https://tutan123.github.io/mengkuang/#cycle10) 使用 Manhattan 的骑手、腕表、自行车和手机网格。按 C 切换视角，H 鸣铃。车载手机显示本地路线，码表显示当前速度。第一人称下可直接点手机查地图、点车铃鸣铃、点码表上的加减键缩放地图。小地图按 O 展开，Y 切换北向与跟随方向，− / + 缩放，点地图或按 M 搜索本镇目的地。虚线路段缺少通行依据。

游戏直接读取 `assets/ride13.js`。若要重新转换网格，在仓库根目录运行 `node tools/manhattan13.js <Manhattan-源码目录>`，使用 88bd649 对应的源码，再运行 `python tools/build.py` 和 `python tools/check.py`。转换器使用该源码目录下的 three.js，网页无需加载 Three.js。

用安装了 Playwright 的 Python 和本机 Chrome 运行 `python tools/ride_test13.py 0`（WebGL）或 `python tools/ride_test13.py 1`（WebGPU），会检查车把点击、地图、目的地和视角切换，并在 review 文件夹保存屏幕贴图。之后运行 `blender -b --factory-startup --python-exit-code 1 --python tools/ride_blender13.py -- --preview`，可从相同的游戏网格重建可编辑的 `project/Heling-cycle13.blend` 和 `assets/Heling-cycle13.glb`。单位为米。Blender 文件另含路边车的三档细节与手持手机。网页实时更新的仪表在导出模型里显示测试时的静态读数。

## 材质与反射

[直接体验主街雨夜骑行](https://tutan123.github.io/mengkuang/?level=2&adapt=1#rain10)。精细档的 WebGPU 使用屏幕空间反射，视野外按建筑、地形和树冠高度近似。WebGL 2 在精细档的湿路面上利用上一帧街景估算反射。快速转身、屏幕边缘和移动目标的倒影会有误差。流畅档保留天空反光。

材质共用带多级渐远纹理的数组。第 26、27 层按 RGB 排列沥青、混凝土地面、白灰墙以及红砖、开裂抹灰、混凝土墙的高度。第 28、29 层为锈蚀金属和波纹铁板的遮蔽、粗糙度与金属度。高度参与近景纹理偏移和积水分布，无碰撞网格改动。

## 运行

默认按设备选择画质并动态调整渲染分辨率。若移动时卡顿，可用[均衡画质](https://tutan123.github.io/mengkuang/?level=1&adapt=1)或[低画质](https://tutan123.github.io/mengkuang/?level=0&adapt=1)进入。首次联网需要下载地形和建筑，后续街区按位置加载。

下载并完整解压仓库，或用 Git 克隆。用新版 Chrome 或 Edge 打开根目录的 `index.html`。游戏会尝试 WebGPU，设备不支持时使用 WebGL 2。也可以在仓库根目录执行以下命令，在浏览器打开 [本地入口](http://localhost:8080/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

| 操作 | 键位 |
| --- | --- |
| 行走、转向、环看 | WASD、拖动鼠标 |
| 步行、自行车、汽车、无人机、踏板车 | 1 到 5 |
| 视角、地图、导航漫游 | C、M、J |
| 手记、相机、隐藏界面 | E、P、F |
| 附近互动、鸣笛、声音 | K、H、L |

把 `#view-basket11`、`#view-gate81` 或 `#view-station11` 加在入口地址末尾，可直接抵达广场篮球场、红旗村门洞或老站。球场上按 K 开始，左右微调，按住 K 蓄力，绿区松手。用 Esc 退出练习。

## 开发

- `src/` 保存界面、渲染、交互、寻路代码和着色器源码。
- `data/` 保留游戏使用的地形、路网、建筑轮廓、基础立面、历史图层和坐标换算代码。v3、v4 等名称标记数据来源。
- `assets/` 包含可直接读取的网格、纹理、车辆和植被资源。街景分块位于 `assets/blocks/`。
- `blender/tools/` 保存建模和机位拟合代码。作者工作目录里的原始 GIS 数据、调查记录、实拍和大型工程文件单独保管，仓库可直接运行游戏，离线建模流水线需要另备上述输入。
- `tools/` 包含前端构建器和浏览器回归测试。修改源码后用 Python 3 和 Node.js 重新生成入口和脚本。直接修改 `map/` 中的生成文件会在下次构建时被覆盖。

```sh
python tools/build.py
python tools/check.py
```

可选的实机测试需要 Python Playwright 和本机 Chrome。运行 `python tools/hoop_test11.py smoke 1` 检查 WebGPU 投篮，末尾用 `0` 检查 WebGL 2。测试截图仅写入本地 `review/`。

## 复原范围

建筑位置由多源轮廓及实拍透视推断，局部年代存在差别。旧文化宫和现状球场使用不同时间图层。楼号、标高、室内陈设与人车行为含推演，不能用于测绘或认定产权。玩家可在 E 手记内查看游戏截帧。私人原片、原片对照图、历史影片和离线全景档案不随仓库分发。

数据和第三方代码见 [来源说明](NOTICES.md)。
