<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f8f9fa"><title>gradCPT 持续性注意实验范式</title>
<link rel="stylesheet" href="style.css?v=3"><script src="app.js?v=4" defer></script>
</head>
<body>
<header><div class="wrap top">
<a class="brand" href="#home"><i aria-hidden="true"><b></b><b></b><b></b><b></b></i>实验范式</a>
<nav aria-label="章节"><a href="#flow">扫描流程</a><a href="#stimulus">图片渐变</a><a href="#score">行为评分</a></nav>
<button id="print" class="print">打印</button>
</div></header>
<main id="home" class="wrap">
<section class="hero">
<div><h1><span>gradCPT</span><br>持续性注意实验</h1>
<p class="lead">被试在功能磁共振（fMRI）扫描期间完成渐变式持续操作任务。研究者根据按键表现计算辨别敏感度 d′，并检验全脑功能连接能否预测该分数。</p>
<p class="credit">Rosenberg 等，<em>Nature Neuroscience</em>（2016）</p></div>
<figure class="plate"><div class="platehead"><span>图片类别与按键规则</span></div>
<div class="pair"><div><img src="assets/city.jpg" alt="城市建筑灰度示意图"><strong>城市图</strong><small>90% · 按键</small></div>
<div><img src="assets/mountain.jpg" alt="山峰灰度示意图"><strong>山地图</strong><small>10% · 不按键</small></div></div>
<figcaption>两类场景随机出现，指导语强调判断准确。</figcaption></figure>
</section>
<section class="chapter" id="flow">
<h2>扫描流程</h2>
<p>被试先签署书面知情同意书。下列各阶段按采集顺序排列，点选可查看详情。</p>
<div class="track" id="phases" aria-label="扫描阶段"></div>
<ol id="printPhases" class="printOnly"></ol><div class="phaseInfo" aria-live="polite"><span id="phaseText"></span></div>
<details class="note"><summary>被试与设备</summary>
<p>31 人参加实验，均为右利手，视力正常或矫正后正常。6 人因头动过大或扫描未覆盖全脑而被排除。最终纳入 25 人，其中女性 13 人，年龄 18–32 岁。</p>
<p>设备为 3T Siemens Trio TIM，配备 32 通道头线圈。研究者另采集了一组二维 T1 加权图像用于配准，论文未注明其采集顺序。</p></details>
<div class="segmentHead"><h3 id="roundTitle">单轮任务安排</h3></div>
<div class="timeline" id="timeline" aria-label="单轮任务顺序，色块宽度不代表时长"></div>
<div class="detailgrid">
<article><div class="glyph">8 s</div><h4>起始注视</h4><p>被试注视屏幕。这段数据在分析时剔除。论文未注明此时注视标记的形状。</p></article>
<article><div class="glyph">4 × 3 min</div><h4>看图与按键</h4><p>每段连续判断 3 分钟。三轮共 12 段，实际做任务的时间合计 36 分钟。</p></article>
<article><div class="glyph" aria-hidden="true">○ <span>→</span> ●</div><h4>区块间隔 32 秒</h4><p>注视屏幕中央的圆圈。间隔的最后 2 秒，圆圈变为圆点，提示下一个任务区块即将开始。</p></article>
</div>
<p><strong>每轮 13 分 44 秒</strong>　8 秒起始注视 ＋ 4 × 180 秒任务 ＋ 3 × 32 秒间隔 ＝ 824 秒。</p>
<details class="note"><summary>为什么两篇论文分别写 30 秒和 32 秒？</summary><p>2016 年原文写「休息 30 秒」，并提到间隔末尾有 2 秒圆点提示，但未明确这 2 秒是否计入 30 秒。2020 年对同一批数据的再分析将完整间隔记为 32 秒，与每轮 13 分 44 秒的总时长吻合。时间轴采用 32 秒，已含提示时间。</p></details>
</section>
<section class="chapter" id="stimulus">
<h2>图片呈现与渐变</h2>
<div class="sim"><div class="demo"><div class="screen"><div class="disc"><img src="assets/city.jpg" alt="渐变起点的城市照片"><img id="overlay" src="assets/mountain.jpg" alt="渐变终点的山地照片"></div></div>
<div class="controls"><button id="play">播放渐变</button><label for="blend">渐变进度</label><input id="blend" type="range" min="0" max="800" value="0" step="1"><output id="ms" for="blend">0 ms</output></div></div>
<div class="simtext"><h3>800 毫秒的图像过渡</h3><p>上一张图逐渐淡出，下一张图同时显现。每个像素的亮度按时间等比例变化，到 400 毫秒时，两张图在同一位置的亮度各占一半。</p>
<h4>原实验的呈现条件</h4><p>灰度图片位于屏幕中央，直径 256 像素，视角直径约 7°。当前图片从上一张图渐入后，随即向下一张过渡。</p>
<small>演示使用示例照片。拖动滑块可停在任一时刻。</small></div></div>
</section>
<section class="chapter" id="score">
<h2>行为评分</h2>
<p>每个任务段分别统计两项比例：城市图中按键的比例为命中率，山地图中按键的比例为误按率。</p>
<div class="take"><h3>d′ ＝ z（命中率）− z（误按率）</h3><p>z 表示将比例换算为标准正态分数。下例设有 90 张城市图和 10 张山地图，拖动滑块可改变按键次数。</p></div>
<div class="calc"><div class="sliders"><label for="hits"><strong>城市图命中次数</strong><output id="hitval"></output></label><input id="hits" type="range" min="0" max="90" value="81">
<label for="false"><strong>山地图误按次数</strong><output id="falseval"></output></label><input id="false" type="range" min="0" max="10" value="2"></div>
<div class="result"><span>本段 d′</span><output id="sensitivity"></output><small id="equation"></small></div></div>
<p>研究者先计算各段的 d′，再取平均值作为该被试的总体成绩。分数越高，表示被试越能区分该按键与该抑制反应的场景。</p>
<details class="note"><summary>渐变期间的按键归属</summary>
<p>当前图像占比达到 80% 后、下一张占比达到 40% 前，按键归给当前图像。其余按键按以下规则处理：</p>
<ul><li>相邻两张图中只有一张尚无反应，按键归给这一张。</li><li>两张都无反应，按键归给时间更近的一张。若其中一张为山地图，则将山地试次判为正确抑制。</li><li>同一张图对应多次按键时，取最快的一次。</li></ul></details>
</section>
<footer><div><strong>文献出处</strong><p>Rosenberg MD, et al. A neuromarker of sustained attention from whole-brain functional connectivity.<br><em>Nature Neuroscience</em> 19, 165–171 (2016). 实验步骤见 Online Methods。</p><a href="https://doi.org/10.1038/nn.4179">DOI 10.1038/nn.4179</a><p>区块间隔时长见 Rosenberg 等（2020），<em>PNAS</em>，实验 1 方法。<br><a href="https://doi.org/10.1073/pnas.1912226117">DOI 10.1073/pnas.1912226117</a></p></div>
<div id="credits"><strong>示例照片</strong><p>Unsplash，灰度处理。<br><a href="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b">城市</a> · <a href="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b">山地</a></p></div></footer>
</main></body></html>
