# 重回湘锰 · 鹤岭镇

[在线进入游戏](https://tutan123.github.io/mengkuang/)　[锰矿公交站](https://tutan123.github.io/mengkuang/#view-bus11)　[合力办公楼](https://tutan123.github.io/mengkuang/#view-officeH11)　[焦化厂运料廊](https://tutan123.github.io/mengkuang/#view-belt11)

在锰矿站按 K 候车和上车，C 切换视角，途中按 K 预约下一站下车。三站区间经过鹤岭大厦，至运输部可乘返程车。路线与站位用于游戏体验，部分位置为推定。

一个面向浏览器的湘潭锰矿及鹤岭镇室外漫游项目。可以沿街行走或骑车，从广场和家属院进入老街，换到空中查看轨道、厂区和校舍，也可以在广场投篮、在学校练习点球。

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
