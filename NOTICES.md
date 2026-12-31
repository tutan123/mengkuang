# 数据与代码来源

## 代码

- [Manhattan-](https://github.com/tutan123/Manhattan-/tree/88bd649) 的球体物理与画质控制经过接口和场地适配。自行车、骑手、仪表、腕表和手机几何取自 `city/bikes.js`、`city/cyclePortrait.js` 和 `city/walkerProps.js`，按 `city/docks.js` 的铰点、动画及显示方式适配。小地图控件、图标和绘制逻辑来自 `city/minimap.js` 与 `minimap.css`。车把手机支架、地形与街道数据、地图投影和中文导航来自湘锰项目。使用源码自带的程序化头盔和面部，未使用可选的人像二进制资源。保留 [MIT 许可](src/third_party/Manhattan-LICENSE.txt) 及源码内署名。
- [GeoD](https://github.com/gaopengbin/geo-downloader/tree/73ec49ccf88c68c342d42c40901fe4d5d1122c87) 的坐标换算保留 MIT 声明，见 [geod.js](data/v7/geod.js)。
- [街口有风](https://github.com/DeianHsu/dashikou) 和 [深圳湾](https://github.com/andylionking/shenzhen-bay) 为流程及表现参考。未打包参考工程或其影音素材。

## 空间资料

本项目对下列资料作局部筛选、投影换算、地形采样、建筑分合与三维重建。原始地理数据与衍生几何分别适用其来源条款。

- © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，ODbL。使用道路、铁路、水面、建筑、地名等要素。
- [GlobalBuildingAtlas](https://github.com/zhu-xlab/GlobalBuildingAtlas) LoD1，见 [论文](https://essd.copernicus.org/articles/17/6647/2025/)。相关数据按 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) 处理。请留意非商业使用限制。
- Qian Shi、Jiajun Zhu、Zhengyu Liu、Haonan Guo、Mengxi Liu、Zihong Liu、Xiaoping Liu 的 [东亚建筑轮廓](https://doi.org/10.5281/zenodo.8174931) 与 Yecheng Zhang、Huimin Zhao、Ying Long 的 [CMAB](https://doi.org/10.6084/m9.figshare.27992417)，交叉校核使用，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。
- 高程采用 USGS SRTM。地表参考 [ESA WorldCover 2021](https://esa-worldcover.org/en/data-access)，CC BY 4.0。Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2022). 卫星图层采用 2022 年 10 月 19 日的 Sentinel-2，10 米像元。
- [Poly Haven](https://polyhaven.com/license) 的 CC0 材质经过通道打包。各贴图的来源及校验信息在 [ASSET_NOTICES.json](ASSET_NOTICES.json) 中。

坐标单位为米，X 向北，Y 向西，Z 以海拔 63 米为零。建筑编号对应数据面，未逐户测量。
