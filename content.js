/* ====================================================================
   PUBGM 主题玩法美术包装 —— 动态内容
   PPT 图表用代码重制为动态效果；图片按真实尺寸智能排版
   ==================================================================== */
const C1 = `
<!-- ===== 第一章 背景介绍 ===== -->
<section class="chapter" id="c1">
 <div class="wrap">
  <div class="ch-head reveal"><div class="ch-num">01</div>
    <div class="ch-titles"><div class="ch-kicker">Background</div><h2>主题玩法背景介绍</h2></div></div>
  <p class="ch-intro reveal">让大家先清楚：我们到底在做什么？主题玩法在整个项目中扮演什么角色，又经历了怎样的进化。</p>

  <div class="card reveal">
    <h3><span class="ic">🎯</span>主题玩法的价值定位<span class="slide-ref">P6</span></h3>
    <p>主题玩法模块的最终目标，是<b>稳定产品 DAU、提升玩家参与率与留存率，实现用户与营收的双重增长</b>。它由三个模块协作支撑——</p>
    <div class="chart reveal"><div class="chart-title">三模块协作关系 · 共同推动商业化价值</div>
      <div class="triad">
        <svg viewBox="0 0 400 368" preserveAspectRatio="xMidYMid meet">
          <line x1="200" y1="92" x2="103" y2="270" stroke="#ff9a3c" stroke-width="1.5" stroke-dasharray="5 4" opacity=".45"/>
          <line x1="200" y1="92" x2="297" y2="270" stroke="#ff9a3c" stroke-width="1.5" stroke-dasharray="5 4" opacity=".45"/>
          <line x1="103" y1="300" x2="297" y2="300" stroke="#ff9a3c" stroke-width="1.5" stroke-dasharray="5 4" opacity=".45"/>
          <circle cx="200" cy="200" r="46" fill="rgba(255,154,60,.1)" stroke="rgba(255,154,60,.4)" stroke-width="1.2"/>
          <text x="200" y="196" text-anchor="middle" fill="#ffc06a" font-size="14" font-weight="700">玩家</text>
          <text x="200" y="215" text-anchor="middle" fill="#ffc06a" font-size="14" font-weight="700">体验</text>
        </svg>
        <div class="node" style="left:50%;top:16.5%"><div class="nh" style="color:var(--cyan)">策划</div><div class="nd">打磨玩法 · 提升留存</div></div>
        <div class="node" style="left:25.75%;top:81.5%"><div class="nh" style="color:var(--amber2)">美术</div><div class="nd">创意内容 · 提吸引力</div></div>
        <div class="node" style="left:74.25%;top:81.5%"><div class="nh" style="color:var(--blue)">市场运营</div><div class="nd">复用资源 · 扩影响力</div></div>
      </div>
    </div>
    <div class="narr">三块是相互协作、缺一不可的关系，一起推动商业化价值的持续提升。</div>
  </div>

  <div class="pullquote reveal">
    <div class="q">"美术不能自嗨，一切为内容和玩法服务，<br>但最终，都为玩家体验服务。"</div>
    <div class="src">—— 源自《游戏设计艺术》，主题玩法美术包装的核心原则</div>
  </div>
  <div class="card reveal">
    <h3><span class="ic">✨</span>美术的价值：包装设计原则<span class="slide-ref">P7</span></h3>
    <p>玩法与主题是<em>不可分离的共生体</em>。普通玩家进入游戏的第一认知往往来自场景主题——只有让玩法与主题高度一致，玩家才有沉浸感；反之会削弱机制、让体验割裂。</p>
    <p>好的美术设计能：<b>放大玩法吸引力、引导玩家认知、解释玩法合理性、传递内容叙事</b>。美术团队的工作，就是把策划提出的抽象想法做<em>视觉转译</em>，把主题叙事与玩法内容可视化呈现。</p>
    <div class="narr">美术在主题玩法中的核心价值，是通过<b>玩法与主题的深度融合</b>，强化沉浸感、提升玩家体验感。它是<em>游戏体验的第一入口</em>。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">📂</span>主题玩法的四大类型<span class="slide-ref">P8</span></h3>
    <div class="grid g4" style="margin-top:18px">
      <div class="tile"><span class="tic">🎉</span><div class="th">节日庆典主题</div><div class="td">冰雪节、万圣节、亚洲春节等全球性节日，最贴近玩家。</div></div>
      <div class="tile"><span class="tic">🤝</span><div class="th">IP 联动主题</div><div class="td">双城之战、龙珠、咒术回战、变形金刚……吸引 IP 粉丝。</div></div>
      <div class="tile"><span class="tic">🌍</span><div class="th">区域定制主题</div><div class="td">匹配地区文化，如中东斋月期间的私人定制版本。</div></div>
      <div class="tile"><span class="tic">💎</span><div class="th">独立原创主题</div><div class="td">世界观、玩法到角色 POI 全部团队原创，最体现创意。</div></div>
    </div>
    <div class="gallery cols-3 reveal" data-shape="land-square">
      <figure class="fig"><img src="assets/web/p08_0.jpg" alt="主题版本" loading="lazy"><figcaption><span class="pg">P8</span>历年主题玩法版本</figcaption></figure>
      <figure class="fig"><img src="assets/web/p08_1.jpg" alt="IP联动" loading="lazy"><figcaption><span class="pg">P8</span>IP 联动 / 原创主题</figcaption></figure>
      <figure class="fig"><img src="assets/web/p08_2.jpg" alt="区域定制" loading="lazy"><figcaption><span class="pg">P8</span>区域定制主题</figcaption></figure>
    </div>
  </div>

  <div class="card reveal" style="background:none;border:none;padding:0;margin-top:14px">
    <h3 style="padding:34px 0 0"><span class="ic">📈</span>主题玩法的三个阶段<span class="slide-ref">P9-14</span></h3>
  </div>
  <div class="timeline">
    <div class="tl-item reveal"><div class="tl-year">2021<br>2022</div>
      <div class="tl-body"><div class="tl-ph">第一阶段 · 尝试期</div><h4>低成本主题还原</h4>
        <p>策划定方向（维京 / 埃及），美术提炼核心元素直接融合，以基础复刻为主，<b>没有系统性包装规划</b>。早期加新内容就有新鲜感，但只能作为起步。</p>
        <div class="gallery cols-2 reveal" style="margin-top:14px">
          <figure class="fig"><img src="assets/web/p10_0.jpg" alt="维京" loading="lazy"><figcaption><span class="pg">P10</span>维京建筑 · 北欧极寒</figcaption></figure>
          <figure class="fig"><img src="assets/web/p10_1.jpg" alt="埃及" loading="lazy"><figcaption><span class="pg">P10</span>埃及建筑 · 阿努比斯神像</figcaption></figure>
        </div>
        <span class="bad">缺乏创新 · 无内容支持 · 没有记忆点</span></div></div>
    <div class="tl-item reveal"><div class="tl-year">2022<br>2023</div>
      <div class="tl-body"><div class="tl-ph">第二阶段 · 探索期</div><h4>无序探索，深一脚浅一脚</h4>
        <p>大量原创尝试，但<b>缺乏系统性全局规划</b>：有时只做 50 米小 POI，有时突然上百米巨型场景。过早拉高玩家体验阈值，团队陷入"策划 PK 美术"的负面博弈。</p>
        <figure class="fig reveal" style="margin-top:14px"><img src="assets/web/p11_1.jpg" alt="探索期" loading="lazy"><figcaption><span class="pg">P11</span>用力过猛的巨型场景，质量"深一脚浅一脚"</figcaption></figure>
        <span class="bad">主题模糊 · 细节堆砌 · 妥协 / 割裂 / 拼凑</span></div></div>
    <div class="tl-item reveal"><div class="tl-year">2024<br>2025</div>
      <div class="tl-body"><div class="tl-ph">第三阶段 · 共创期</div><h4>融合共创，为玩家体验负责</h4>
        <p>重新明确目标——一起为玩家体验负责。搭建标准化美术包装体系、优化协作流程，玩法创新与美术创意同步释放。</p>
        <span class="bad good">参与率创历史最高且稳定 · 外网口碑显著提升 · 体验更完整</span></div></div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">📊</span>数据印证：从波动到稳定<span class="slide-ref">P13-14</span></h3>
    <div class="grid g2" style="margin-top:18px">
      <div class="chart"><div class="chart-title" style="color:var(--red)">转型前 · 参与率波动不稳定</div>
        <div class="bars unstable reveal">
          <div class="bar" data-h="55"></div><div class="bar" data-h="32"></div><div class="bar" data-h="78"></div>
          <div class="bar" data-h="40"></div><div class="bar" data-h="65"></div><div class="bar" data-h="28"></div>
          <div class="bar" data-h="70"></div><div class="bar" data-h="45"></div><div class="bar" data-h="60"></div>
          <div class="bar" data-h="35"></div><div class="bar" data-h="72"></div><div class="bar" data-h="48"></div>
        </div><div class="bars-label">质量靠灵感随机输出，难以把控</div></div>
      <div class="chart"><div class="chart-title" style="color:var(--green)">共创期 · 参与率稳定走高</div>
        <div class="bars stable reveal">
          <div class="bar" data-h="62"></div><div class="bar" data-h="68"></div><div class="bar" data-h="72"></div>
          <div class="bar" data-h="75"></div><div class="bar" data-h="80"></div><div class="bar" data-h="82"></div>
          <div class="bar" data-h="85"></div><div class="bar" data-h="88"></div><div class="bar" data-h="90"></div>
          <div class="bar" data-h="92"></div><div class="bar" data-h="95"></div><div class="bar" data-h="98"></div>
        </div><div class="bars-label">标准化体系下，质量稳定可控</div></div>
    </div>
  </div>
 </div>
</section>`;

const C2 = `
<!-- ===== 第二章 问题复盘 ===== -->
<section class="chapter" id="c2">
 <div class="wrap">
  <div class="ch-head reveal"><div class="ch-num">02</div>
    <div class="ch-titles"><div class="ch-kicker">Review & Insight</div><h2>问题复盘与竞品分析</h2></div></div>
  <p class="ch-intro reveal">我们具体是怎么改变的？先从问题复盘开始——创意团队如何从无序混乱，逐步走向有序运转。</p>

  <div class="card reveal">
    <h3><span class="ic">⚠️</span>痛点归因：玩家体验断层<span class="slide-ref">P16</span></h3>
    <p>对全年过往版本做系统性梳理后，我们总结出<b>五类核心问题</b>，它们直接导致玩家体验断层：</p>
    <div class="grid g3" style="margin-top:18px">
      <div class="tile"><div class="th" style="color:var(--red)">① 辨识度低</div><div class="td">忍者主题却像施工现场，没有具象视觉符号，感受不到主题氛围。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">② 内容缺失</div><div class="td">埃及场景生硬塞入现代几何造型，缺少叙事支撑。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">③ 堆砌拼凑</div><div class="td">多个不相关元素强行拼凑，没有逻辑支撑。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">④ 缺乏创新</div><div class="td">简单复刻换皮，同质化严重，无法满足新鲜感。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">⑤ 没有记忆点</div><div class="td">埃及=建筑+阿努比斯直接照搬，丧失独特性。</div></div>
      <div class="tile" style="background:rgba(255,93,108,.08);border-color:rgba(255,93,108,.3)"><div class="th" style="color:var(--amber2)">本质</div><div class="td">美术始终停留在浅层"视觉"层面，没有真正服务于游戏体验。</div></div>
    </div>
    <figure class="fig reveal"><img src="assets/web/p16_0.jpg" alt="痛点" loading="lazy"><figcaption><span class="pg">P16</span>过往版本痛点实例：辨识度低、内容缺失、堆砌拼凑</figcaption></figure>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🎯</span>思考：从"视觉装饰"到"共创体验"<span class="slide-ref">P17-18</span></h3>
    <p>参考《塞尔达传说：王国之泪》的验证结论——玩家愿意持续游玩，靠的是<b>自由探索、剧情沉浸和多感官刺激</b>。我们把目标拆解为四个关键维度：</p>
    <div class="grid g4" style="margin-top:18px">
      <div class="tile"><span class="tic">👁</span><div class="th">高识别度</div><div class="td">第一眼就 get 到"这是什么主题"，不用猜。</div></div>
      <div class="tile"><span class="tic">🌊</span><div class="th">沉浸氛围</div><div class="td">环境叙事有效传达，主题逻辑可信。</div></div>
      <div class="tile"><span class="tic">📖</span><div class="th">内容叙事</div><div class="td">每个角色、场景、道具都有存在的合理性。</div></div>
      <div class="tile"><span class="tic">⭐</span><div class="th">独特记忆点</div><div class="td">做出 PUBGM 自己的特色，让玩家记住。</div></div>
    </div>
    <div class="narr">要做到这四点，必须重新思考三个问题：<b>玩家到底期待什么？竞品做了什么值得借鉴？PUBGM 产品有哪些局限性？</b></div>
  </div>

  <div class="pullquote reveal">
    <div class="q">玩家想要的，不仅是一个"能战斗的空间"，<br>而是可自由探索的丰富环境、好玩的社交、有惊喜感的内容。</div>
    <div class="src">—— 来自 MUR 调研 / CE 与社群反馈　P19</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🎬</span>竞品洞察：《堡垒之夜》51 区<span class="slide-ref">P20</span></h3>
    <figure class="fig vid reveal"><span class="vtag">▶ 51区·堡垒之夜.mp4</span><img src="assets/web/p20_0.jpg" alt="51区" loading="lazy"><figcaption><span class="pg">P20</span>沙漠中的三角形建筑——呼应真实 51 区测试塔</figcaption></figure>
    <p style="margin-top:20px"><b>玩家痛点：</b>地图太复杂、室内迷路、影响跑毒。吃鸡游戏要增加探索深度，却受限于跑毒机制——探索空间一大，玩家容易被毒死在里面。</p>
    <p><b>堡垒之夜的巧妙答案：</b>三角形建筑（呼应谷歌地图上 51 区真实的三角测试塔），地下实验室中心有操控台，激活后从下到上所有舱门打开，形成<em>反重力风墙</em>，玩家可从最深层地底直接飞出屋顶快速离开。</p>
    <div class="narr">既满足探索欲，又解决了无法快速离开的问题，还用大众熟知的"51 区外星人"故事做整体包装——反重力飞行、隐身药水都有了合理解释。<b>这就是用世界观给玩法找合理性的范本。</b></div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🐛</span>世界观驱动：《堡垒之夜·雷霆攻势》<span class="slide-ref">P21</span></h3>
    <p>结论先行：他们的逻辑是<b>通过世界观内容驱动，实现美术创意与玩法、叙事的统一包装</b>。主题名很隐晦，但靠极具辨识度的美术设计，让玩家一到就 get "虫族入侵"的背景。</p>
    <figure class="fig vid reveal"><span class="vtag">▶ 雷霆攻势</span><img src="assets/web/p21_0.jpg" alt="雷霆攻势" loading="lazy"><figcaption><span class="pg">P21</span>全链路主题化包装——两大阵营对抗</figcaption></figure>
    <div class="vs reveal">
      <div class="vs-col good" style="background:rgba(70,201,139,.06);border-color:rgba(70,201,139,.25)">
        <h4 style="color:var(--green)">🐛 变异虫族阵营</h4>
        <ul style="list-style:none"><li style="padding-left:0">虫族女皇 BOSS</li><li style="padding-left:0">虫子爪子手炮</li><li style="padding-left:0">虫子造型载具</li><li style="padding-left:0">巨大腐败虫巢地标 · 绿烟污染</li></ul></div>
      <div class="vs-mid"><span>VS</span></div>
      <div class="vs-col good" style="background:rgba(91,155,255,.06);border-color:rgba(91,155,255,.25)">
        <h4 style="color:var(--blue)">🤖 OXR 反抗军</h4>
        <ul style="list-style:none"><li style="padding-left:0">机械飞行器载具</li><li style="padding-left:0">科技感武器</li><li style="padding-left:0">军营路障封锁区</li><li style="padding-left:0">技能勋章体系</li></ul></div>
    </div>
    <div class="narr">成功本质：<b>用世界观串起所有内容</b>，美术负责营造氛围、传递叙事、把玩法机制做主题化包装。玩家身处一个完整故事里，代入感极强。</div>
  </div>

  <div class="pullquote reveal"><div class="q">"一切都源于一个故事。"</div>
    <div class="src">—— 迪士尼演讲开场　·　玩家体验源于故事　P22</div></div>
  <div class="card reveal">
    <h3><span class="ic">🏰</span>从主题乐园吸取灵感<span class="slide-ref">P23-24</span></h3>
    <div class="vs reveal">
      <div class="vs-col bad"><h4>普通游乐园</h4><ul>
        <li>无 IP、无主题、无内容</li><li>以设施为中心（旋转木马、过山车）</li>
        <li>设施堆砌、逻辑混乱、容易迷路</li><li>仅满足基础"玩设备"的需求</li></ul></div>
      <div class="vs-mid"><span>VS</span></div>
      <div class="vs-col good"><h4>迪士尼主题乐园</h4><ul>
        <li>每个区域有自己的 IP 与原生故事</li><li>"睡美人城堡"中心辐射式布局解决迷路</li>
        <li>建筑、路灯、座椅、制服都符合主题</li><li>逻辑自洽的沉浸式体验</li></ul></div>
    </div>
    <div class="gallery land-port reveal">
      <figure class="fig"><img src="assets/web/p23_1.jpg" alt="普通乐园" loading="lazy"><figcaption><span class="pg">P23</span>普通游乐园：设施堆砌、无主题</figcaption></figure>
      <figure class="fig"><img src="assets/web/p24_0.jpg" alt="哈利波特" loading="lazy"><figcaption><span class="pg">P24</span>哈利波特园区：世界观打造沉浸体验</figcaption></figure>
    </div>
    <div class="narr">哈利波特园区是经典案例：你不只是坐过山车，而是化身哈利参加"禁忌之旅"。这引出玩家更深层的需求——<b>不仅想看、想玩，还想成为故事里的一员</b>。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🎭</span>产品形态决定内容深度<span class="slide-ref">P25</span></h3>
    <div class="grid g3" style="margin-top:18px">
      <div class="tile"><div class="th" style="color:var(--gold)">🎬 Disneyland</div><div class="td"><b>电影模式</b>——经典电影 IP 的原生故事、角色与沉浸项目深度绑定，自带完整内容体系。</div></div>
      <div class="tile"><div class="th" style="color:var(--purple)">📺 Fortnite</div><div class="td"><b>美剧模式</b>——每季全新主题，背后有兼容性极强的世界观，季季剧情串联。</div></div>
      <div class="tile" style="border-color:rgba(255,154,60,.4)"><div class="th" style="color:var(--amber2)">📱 PUBGM</div><div class="td"><b>短视频模式</b>——无宏大世界观，版本独立。优势灵活快速，劣势难沉淀长期价值。</div></div>
    </div>
    <figure class="fig reveal"><img src="assets/web/p25_0.jpg" alt="产品形态" loading="lazy"><figcaption><span class="pg">P25</span>三种产品形态差异对比</figcaption></figure>
  </div>
 </div>
</section>`;

const C3 = `
<!-- ===== 第三章 方法论框架 ===== -->
<section class="chapter" id="c3">
 <div class="wrap">
  <div class="ch-head reveal"><div class="ch-num">03</div>
    <div class="ch-titles"><div class="ch-kicker">Methodology</div><h2>核心方法论 · 美术包装框架</h2></div></div>
  <p class="ch-intro reveal">了解了玩家需求和成功经验，能直接照搬吗？不行——每个产品都有自己的定位和局限性。</p>

  <div class="card reveal">
    <h3><span class="ic">🚧</span>PUBGM 的四大产品局限<span class="slide-ref">P27</span></h3>
    <div class="grid g2" style="margin-top:18px">
      <div class="tile"><div class="th" style="color:var(--red)">🌐 全球化认知差异</div><div class="td">覆盖北美、中东、东南亚、欧洲，认知门槛与文化禁忌差异巨大（宗教符号、政治符号、手势均有风险）。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">🕳 世界观空心化</div><div class="td">战术射击游戏，缺乏原生 IP 内核，没有宏大历史背景可挖掘。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">⚡ 版本高频迭代</div><div class="td">平均 2 个月一个主题、双版本并行，注定是"快消品"定位，创意打磨时间极紧。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">📉 低端机型适配</div><div class="td">国外用户机型偏低，无法堆砌高精度资产，硬拼画质会断崖式减分。</div></div>
    </div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🔑</span>局限性的破局思路<span class="slide-ref">P28</span></h3>
    <div class="grid g2" style="margin-top:18px">
      <div class="tile"><div class="th" style="color:var(--green)">轻量化叙事</div><div class="td">没有底层世界观，就跟着主题自建——不需深度叙事，做到轻量化故事即可。</div></div>
      <div class="tile"><div class="th" style="color:var(--green)">高效制作流程</div><div class="td">玩法内容模块化包装、全面并行制作，适配高频更新节奏。</div></div>
      <div class="tile"><div class="th" style="color:var(--green)">大众刻板印象</div><div class="td">主视觉以市面灌输给大众的刻板印象为出发点，降低认知门槛。</div></div>
      <div class="tile"><div class="th" style="color:var(--green)">创意美术视觉分级</div><div class="td">按重要程度匹配品质阶梯，重要内容重投入，次要内容做简化。</div></div>
    </div>
  </div>

  <div class="card reveal" style="text-align:center">
    <h3 style="justify-content:center"><span class="ic">🧩</span>PUBGM 美术包装框架<span class="slide-ref">P29</span></h3>
    <p style="text-align:center;max-width:680px;margin:14px auto 0">核心三维度：<b>轻量化叙事 + 主题核心锚点 + 视觉贯穿符号</b>。外围三个维度层层向内传递，最终都服务于中心的玩家体验。</p>
    <div class="orbit reveal">
      <div class="ring"></div>
      <div class="core"><div class="ct">最终服务</div><div class="cm">玩家体验</div><div class="ct" style="margin-top:3px">看得懂·记得住·有惊喜</div></div>
      <div class="onode n1"><div class="en">NARRATIVE</div><div class="zh">轻量化叙事</div><div class="tag">沉浸感</div></div>
      <div class="onode n2"><div class="en">VISUAL IDENTITY</div><div class="zh">主题核心锚点</div><div class="tag">识别度</div></div>
      <div class="onode n3"><div class="en">IMMERSION</div><div class="zh">视觉贯穿符号</div><div class="tag">一致性</div></div>
    </div>
    <div class="narr" style="text-align:left">这个框架让美术团队从"零散执行"转向"有逻辑的系统输出"，是团队从无序走向有序运行的关键。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">📜</span>维度一 · 轻量化叙事的价值<span class="slide-ref">P30-31</span></h3>
    <p>即使是 BR 射击游戏、即使玩家只待几分钟，"短平快"也不代表可以"乱拼凑"。<b>正因为时间短，更需要逻辑自洽的背景故事作为根基。</b>不是写几万字小说，而是用一句话讲清：<em>这里是哪？发生过什么？为什么是这个状态？</em></p>
    <div class="grid g2">
      <div class="method-card m1"><span class="mc-tag">对外 · 面向玩家</span><h4>增强沉浸与代入</h4><p>激发好奇心与探索欲，支撑多维度叙事，提升版本内容丰富度。</p></div>
      <div class="method-card m2"><span class="mc-tag">对内 · 面向团队</span><h4>统一创作逻辑</h4><p>让玩法、美术、叙事协同一致，降低沟通与返工成本，提升研发效率。</p></div>
    </div>
    <div class="vs reveal" style="margin-top:22px">
      <div class="vs-col bad"><h4>❌ 错误示例（缺乏内容）</h4>
        <p style="color:var(--txt2);font-size:15px">"这是一个亚特兰蒂斯的主题。"</p>
        <p style="color:var(--txt3);font-size:13px;margin-top:8px">平淡、无内容，起不到指导作用。</p></div>
      <div class="vs-mid"><span>→</span></div>
      <div class="vs-col good"><h4>✓ 正确示例（引入冲突）</h4>
        <p style="color:var(--txt);font-size:15px">"古雅典海底神殿中，波塞冬与海怪展开对决，一路厮杀冲出海面，在天光之下缓缓石化凝固。"</p>
        <p style="color:var(--txt3);font-size:13px;margin-top:8px">标准：强冲突 + 可视化。</p></div>
    </div>
    <div class="narr">前期一定要想清楚要做什么内容——我们曾因反复调整逾期 2 个月。背景叙事能拉起团队统一认知，避免美术像无头苍蝇一样乱试。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🧠</span>碎片化叙事 · 玩家推理闭环<span class="slide-ref">P32-33</span></h3>
    <p>游戏用碎片化叙事呈现世界，而非像电影那样直接讲述（引用<em>宫崎英高</em>的方法：让玩家用想象力补全故事空白）。靠 PV、界面、POI 互动等多环节，一层层传递主题内容。</p>
    <div class="flow reveal">
      <div class="step"><h5>环境/建筑/文明</h5><p>建立初步认知</p></div>
      <div class="step"><h5>灾难/事件痕迹</h5><p>发现场景留下的线索</p></div>
      <div class="step"><h5>玩法/互动</h5><p>体验中串联信息</p></div>
      <div class="step"><h5>主题/背景故事</h5><p>感知背后完整逻辑</p></div>
    </div>
    <figure class="fig vid reveal" style="margin-top:24px"><span class="vtag">▶ 外星球场景叙事.mp4</span><img src="assets/web/p33_0.jpg" alt="外星片场" loading="lazy"><figcaption><span class="pg">P33</span>堡垒之夜"好莱坞外星片场"——环境叙事的玩家推理闭环</figcaption></figure>
    <div class="narr">堡垒之夜把沙漠区域改造成外星片场：紫色草地是染料浇灌、奇异植物背后有木架支撑、山石是人工道具——遵循现实合理性。玩家顺着细节探索，就能自己串联出"外星战争片拍摄基地"的逻辑。</div>
  </div>
 </div>
</section>`;

const C4 = `
<!-- ===== 第四章 案例分享 ===== -->
<section class="chapter" id="c4">
 <div class="wrap">
  <div class="ch-head reveal"><div class="ch-num">04</div>
    <div class="ch-titles"><div class="ch-kicker">Case Study</div><h2>PUBGM 主题玩法案例分享</h2></div></div>
  <p class="ch-intro reveal">这套方法放在 PUBGM 里，具体怎么落地？从问题卡点入手，看框架如何解决。</p>

  <div class="card reveal">
    <div class="case-head"><span class="case-tag">案例 01</span><h3 style="margin:0">亚特兰蒂斯主题 · 完整框架落地<span class="slide-ref">P34-44</span></h3></div>
    <figure class="fig vid reveal" style="margin-top:18px"><span class="vtag">▶ video(5).mp4</span><img src="assets/web/p35_0.jpg" alt="亚特兰蒂斯" loading="lazy"><figcaption><span class="pg">P35</span>亚特兰蒂斯主题版本演示视频</figcaption></figure>
    <p style="margin-top:20px"><b>前期两大核心卡点：</b></p>
    <div class="grid g2">
      <div class="tile"><div class="th" style="color:var(--red)">① 如何让玩家 get 到主题？</div><div class="td">神话题材认知不统一——《海王》是人类建筑+深海科技，《刺客信条·奥德赛》极度科幻。缺乏统一视觉锚点。</div></div>
      <div class="tile"><div class="th" style="color:var(--red)">② 如何让水下战斗合理化？</div><div class="td">水下只能游泳，强行射击很违和。用什么方式说服玩家相信水下可以战斗？</div></div>
    </div>
    <div class="gallery port-land reveal">
      <figure class="fig"><img src="assets/web/p38_1.jpg" alt="叙事切片" loading="lazy"><figcaption><span class="pg">P38</span>弗洛伦萨喷泉"波塞冬大战海怪"故事切片</figcaption></figure>
      <div style="display:flex;flex-direction:column;gap:16px">
        <figure class="fig"><img src="assets/web/p36_0.jpg" alt="对比" loading="lazy"><figcaption><span class="pg">P36</span>《海王》与《刺客信条》呈现差异巨大</figcaption></figure>
        <figure class="fig"><img src="assets/web/p37_1.jpg" alt="早期概念" loading="lazy"><figcaption><span class="pg">P37</span>早期惯性概念图——团队无法识别主题</figcaption></figure>
      </div>
    </div>

    <div class="divider"></div>
    <p><b>第一步 · 轻量化叙事定方向：</b>挖掘神话——亚特兰蒂斯由海神波塞冬创建、被大洪水淹没。提炼出一句话：</p>
    <div class="pullquote" style="margin:18px 0">
      <div class="q" style="font-size:clamp(17px,2.5vw,24px)">"在古希腊海底神殿中，波塞冬与海怪对决后，冲出海面石化凝固。"</div>
      <div class="src">这不是写给玩家的，而是写给团队、统一方向的</div>
    </div>

    <p><b>第二步 · 主题核心锚点（视觉反差）：</b>以"海神波塞冬"作锚点（辨识度），引入"对决石化"的内容冲突，设计成巨型场景地标。场景做"残破与辉煌"的反差——</p>
    <div class="vs reveal">
      <div class="vs-col bad" style="background:rgba(244,208,111,.06);border-color:rgba(244,208,111,.3)">
        <h4 style="color:var(--gold)">🌊 水上 · 荒废凄美</h4>
        <ul style="list-style:none"><li style="padding-left:0">风化残破的建筑</li><li style="padding-left:0">残垣断臂的海神雕像</li><li style="padding-left:0">鲜花绿植覆盖 · 失落文明感</li></ul></div>
      <div class="vs-mid"><span>反差</span></div>
      <div class="vs-col good" style="background:rgba(70,217,208,.06);border-color:rgba(70,217,208,.3)">
        <h4 style="color:var(--cyan)">🏛 水下 · 壮观华丽</h4>
        <ul style="list-style:none"><li style="padding-left:0">金碧辉煌的希腊神殿</li><li style="padding-left:0">完好精致的建筑</li><li style="padding-left:0">探索的惊喜感</li></ul></div>
    </div>
    <div class="gallery masonry reveal">
      <figure class="fig span2"><img src="assets/web/p40_1.jpg" alt="海底神殿" loading="lazy"><figcaption><span class="pg">P40</span>古希腊海底神殿建筑（竖向）</figcaption></figure>
      <figure class="fig"><img src="assets/web/p39_0.jpg" alt="地标" loading="lazy"><figcaption><span class="pg">P39</span>波塞冬大战海怪——巨型场景地标</figcaption></figure>
      <figure class="fig"><img src="assets/web/p40_0.jpg" alt="风格拆解" loading="lazy"><figcaption><span class="pg">P40</span>建筑风格拆解</figcaption></figure>
    </div>

    <p style="margin-top:22px"><b>第三步 · 视觉符号"海洋之心"解决水下战斗：</b>提炼贯穿全版本的能量核心载体。激活后在海水中撑起巨大力场罩、屏蔽海水，玩家在罩内可正常跑步射击——<em>视觉化地解释了水下战斗的合理性</em>。能量还渗透到武器、载具、道具，把所有玩法内容串联起来。</p>
    <figure class="fig reveal"><img src="assets/web/p41_0.jpg" alt="海洋之心" loading="lazy"><figcaption><span class="pg">P41</span>"海洋之心"——贯穿全版本的能量核心，串联三叉戟 / 载具 / 道具</figcaption></figure>
    <div class="narr">做创意不是靠灵感爆发，而是靠<b>"先定叙事、再找锚点、最后用符号串联"</b>的标准化流程。再抽象的需求、再违和的玩法，都能合理串联在一起。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">⚙️</span>创意团队设计流程 · 7 步<span class="slide-ref">P43</span></h3>
    <div class="flow reveal">
      <div class="step"><h5>需求拆解</h5><p>抽象需求拆成关键信息</p></div>
      <div class="step"><h5>考据调研</h5><p>收集文化与行业参考</p></div>
      <div class="step"><h5>创意脑暴</h5><p>收集可视化方案</p></div>
      <div class="step"><h5>叙事定调</h5><p>轻量化叙事统一认知</p></div>
      <div class="step"><h5>锚点提炼</h5><p>抽象想法转可视化锚点</p></div>
      <div class="step"><h5>符号串联</h5><p>统一符号串起所有内容</p></div>
      <div class="step"><h5>概念产出</h5><p>输出概念设计可视化</p></div>
    </div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🌪</span>创意脑暴的筛选逻辑<span class="slide-ref">P44</span></h3>
    <div class="pullquote" style="margin:0 0 20px">
      <div class="q" style="font-size:clamp(16px,2.3vw,21px)">"脑暴阶段拒绝主观评判，保证创意丰富性；<br>筛选阶段，需建立可量化标准，避免创意跑偏。"</div>
      <div class="src">—— 引用自 GDC 创意演讲</div>
    </div>
    <p>四个明确的筛选标准，替代个人喜好：</p>
    <div class="chips">
      <span class="chip nu">① 主题化 · 不脱离主题方向</span><span class="chip nu">② 认知度 · 符合大众认知</span>
      <span class="chip nu">③ 可视化 · 能落地为具象元素</span><span class="chip nu">④ 差异化 · 规避同质化套路</span>
    </div>
    <div class="kwcloud reveal" style="margin-top:20px">
      <span class="kw hot">波塞冬</span><span class="kw hot">海洋之心</span><span class="kw">三叉戟</span><span class="kw">海怪</span>
      <span class="kw">水晶穹顶</span><span class="kw">青铜战船</span><span class="kw">海底隧道</span><span class="kw">众神雕像</span>
      <span class="kw">贝壳号角</span><span class="kw">黄金回廊</span><span class="kw">水下宫殿</span><span class="kw">深海生物</span>
      <span class="kw">潮汐泉</span><span class="kw">失落大陆</span><span class="kw">海神神殿</span><span class="kw">大洪水</span>
    </div>
  </div>

  <div class="card reveal">
    <div class="case-head"><span class="case-tag">案例 02</span><h3 style="margin:0">维京主题 · 主题核心锚点<span class="slide-ref">P45-48</span></h3></div>
    <div class="gallery cols-2 reveal" style="margin-top:18px">
      <figure class="fig vid"><span class="vtag">▶ EN_版本1.mp4</span><img src="assets/web/p45_0.jpg" alt="维京" loading="lazy"><figcaption><span class="pg">P45</span>维京主题"被封印的巨龙"演示</figcaption></figure>
      <figure class="fig"><img src="assets/web/p46_0.jpg" alt="封印巨龙" loading="lazy"><figcaption><span class="pg">P46</span>Landmark · 被封印的巨龙地标</figcaption></figure>
    </div>
    <p style="margin-top:20px"><b>核心锚点 = 功能复合体</b>，需同时满足三个条件：</p>
    <div class="grid g3">
      <div class="tile"><span class="tic">👁</span><div class="th">强视觉元素</div><div class="td">封印巨龙作为中心地标，巨大、高耸，快速辨识+指引方向。</div></div>
      <div class="tile"><span class="tic">🎮</span><div class="th">玩法核心</div><div class="td">高级资源点，特定时间冰龙融化变 BOSS 飞走，山体崩塌露出宝藏。</div></div>
      <div class="tile"><span class="tic">📖</span><div class="th">叙事载体</div><div class="td">周围冰刺、毁坏的维京建筑，拼接出"维京斗恶龙"的故事。</div></div>
    </div>
    <div class="formula reveal">
      <div class="fx"><div class="ft">辨识度</div><div class="fs">大众认知</div></div><div class="op">+</div>
      <div class="fx"><div class="ft">内容冲突</div><div class="fs">可视化</div></div><div class="op">=</div>
      <div class="fx res"><div class="ft">差异化表达</div><div class="fs">独特性</div></div>
    </div>
    <p style="margin-top:18px;color:var(--txt3);font-size:14px">维京主题：蛮荒+冰雪+龙（大众刻板印象）→ 引入"恶龙被维京人用魔法封印"的冲突 → 做出产品差异化。</p>
    <div class="narr"><b>核心锚点三大避坑：</b>① 只有视觉、无内容叙事 → 空壳；② 孤立无支持、缺乏可信度 → 玩家困惑；③ 无交互玩法、缺少参与感 → "大老远白跑一趟"。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">📍</span>POI 设计逻辑 · 承载六大核心<span class="slide-ref">P49-51</span></h3>
    <p>地标只是 POI 的"引流入口"，真正让玩家沉浸的是 POI 本身。开放世界 POI 的黄金法则是<em>"与周围环境的视觉/功能反差"</em>。在 PUBG 里，POI 需承载六大核心内容：</p>
    <div class="grid g3 poi-list">
      <div class="tile"><div class="tn">01</div><div class="th">版本主题</div><div class="td">明确美学基调，赋予独特性与高辨识度。</div></div>
      <div class="tile"><div class="tn">02</div><div class="th">场景探索</div><div class="td">引人入胜的环境，激发好奇心（参考《艾尔登法环》）。</div></div>
      <div class="tile"><div class="tn">03</div><div class="th">战斗关卡</div><div class="td">建筑与掩体把控节奏，提供多维度战术选择。</div></div>
      <div class="tile"><div class="tn">04</div><div class="th">环境叙事</div><div class="td">视觉线索让玩家拼凑出背景故事。</div></div>
      <div class="tile"><div class="tn">05</div><div class="th">玩法机制</div><div class="td">可互动内容，给玩家有趣的互动体验。</div></div>
      <div class="tile"><div class="tn">06</div><div class="th">物资奖励</div><div class="td">高风险高回报，含装备+情感奖励（彩蛋/剧情/奇观）。</div></div>
    </div>
    <div class="gallery cols-2 reveal">
      <figure class="fig"><img src="assets/web/p49_0.jpg" alt="POI反差" loading="lazy"><figcaption><span class="pg">P49</span>POI 设计逻辑——反差驱动体验</figcaption></figure>
      <figure class="fig"><img src="assets/web/p51_0.jpg" alt="POI思路" loading="lazy"><figcaption><span class="pg">P51</span>建筑一致性 · 关卡合理性 · 功能玩法绑定</figcaption></figure>
    </div>
    <div class="pullquote" style="margin-top:24px">
      <div class="q" style="font-size:clamp(16px,2.3vw,22px)">"成功的 POI 不只是一个地点，<br>它是融合美学、战术、叙事、玩法的载体。"</div></div>
  </div>

  <div class="card reveal">
    <div class="case-head"><span class="case-tag">案例 03</span><h3 style="margin:0">蒸汽时代主题 · 视觉符号<span class="slide-ref">P52</span></h3></div>
    <p style="margin-top:14px">视觉符号是贯穿主题全链路（场景、载具、NPC、玩法、宣传）的核心，解决"玩法与美术脱节"的痛点。设定基础：必须服务世界观，确保<b>同一题材、同一时代、统一设计语言、统一运行逻辑</b>。</p>
    <div class="grid g3">
      <div class="tile"><div class="th" style="color:var(--gold)">统一题材时代</div><div class="td">蒸汽朋克 / 大英帝国 · 维多利亚特征</div></div>
      <div class="tile"><div class="th" style="color:var(--gold)">统一设计语言</div><div class="td">机械齿轮 / 蒸汽贯穿所有载具武器</div></div>
      <div class="tile"><div class="th" style="color:var(--gold)">统一运行逻辑</div><div class="td">蒸汽 / 齿轮驱动，不出现电力与触摸屏</div></div>
    </div>
    <div class="narr">从大型建筑、火车，到赌场水果机、电梯、机器人、宝箱——所有装置都是蒸汽动力、齿轮传动。这样确保整个世界的可信度，所有内容在底层逻辑上都合理自洽。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">📋</span>落地工具 · 全链路看板 & 一致性标准<span class="slide-ref">P53-54</span></h3>
    <p><b>全链路主题包装看板：</b>在概念方向明确后，与策划共同明确「全链路包装清单」，前期锁定 70%-80% 重要需求，让美术能在初期做完整规划，解决"需求零散、被动等待、临时漏提"的问题。</p>
    <figure class="fig reveal"><img src="assets/web/p53_0.jpg" alt="全链路看板" loading="lazy"><figcaption><span class="pg">P53</span>全链路主题包装看板——版本内所有可包装模块</figcaption></figure>
    <div class="divider"></div>
    <p><b>一致性标准（不是千篇一律）：</b></p>
    <div class="grid g2">
      <div class="tile"><div class="th" style="color:var(--cyan)">全局视觉统一</div><div class="td">用叙事/锚点/符号做校队标准：剔除超认知设计、调整违背世界观的内容、把控设计语言统一。</div></div>
      <div class="tile"><div class="th" style="color:var(--cyan)">创意资源统筹</div><div class="td">像宝马按受众分配款式与成本——核心模块重投入，次要模块简化，避免资源错配。</div></div>
    </div>
    <figure class="fig reveal"><img src="assets/web/p54_0.jpg" alt="一致性" loading="lazy"><figcaption><span class="pg">P54</span>一致性标准：全局视觉统一 + 创意资源统筹</figcaption></figure>
  </div>

  <div class="card reveal">
    <div class="case-head"><span class="case-tag">案例 04</span><h3 style="margin:0">金沙王朝主题 · 抽象概念创新<span class="slide-ref">P56-57,71</span></h3></div>
    <figure class="fig vid reveal" style="margin-top:18px"><span class="vtag">▶ EN_版本1.mp4</span><img src="assets/web/p58_0.jpg" alt="金沙王朝" loading="lazy"><figcaption><span class="pg">P58</span>《金沙王朝》主题版本演示</figcaption></figure>
    <p style="margin-top:20px"><b>三个核心需求信息：</b>① 中东玩家定制；② 沿用浮空岛形式（已做多次，需创新）；③ 抽象的"时间回溯"玩法概念——最难视觉化。</p>
    <p><b>推演路径：</b>参考《波斯王子：时之沙》用沙子表现时间 → "时间+沙子"自然联想到<em>沙漏</em> → 沙漏成为核心视觉锚点 → 结合上下双层镜像城市灵感。最终轻量化叙事：</p>
    <div class="pullquote" style="margin:18px 0">
      <div class="q" style="font-size:clamp(15px,2.2vw,20px)">"中东金沙王朝浮空岛借时间回溯魔法，幻化出海市蜃楼般的双岛镜像——下岛是辉煌的盛世宫殿，上岛是沙化的废墟倒影，整体形成巨型沙漏的意象。"</div></div>
    <div class="vs reveal">
      <div class="vs-col good" style="background:rgba(244,208,111,.06);border-color:rgba(244,208,111,.3)">
        <h4 style="color:var(--gold)">⬇ 下岛 · 辉煌盛世宫殿</h4>
        <ul style="list-style:none"><li style="padding-left:0">绿洲园林、生机盎然</li><li style="padding-left:0">金碧辉煌的皇宫</li></ul></div>
      <div class="vs-mid"><span>⧖</span></div>
      <div class="vs-col bad" style="background:rgba(167,139,255,.06);border-color:rgba(167,139,255,.3)">
        <h4 style="color:var(--purple)">⬆ 上岛 · 沙化废墟倒影</h4>
        <ul style="list-style:none"><li style="padding-left:0">完全沙化的建筑废墟</li><li style="padding-left:0">历史厚重感</li></ul></div>
    </div>
    <div class="gallery cols-2 reveal">
      <figure class="fig"><img src="assets/web/p57_0.jpg" alt="沙漏浮空岛" loading="lazy"><figcaption><span class="pg">P57</span>沙漏意象 × 上下双岛镜像——概念落地</figcaption></figure>
      <figure class="fig"><img src="assets/web/p71_0.jpg" alt="POI落地" loading="lazy"><figcaption><span class="pg">P71</span>POI 场景设计落地：世界观叙事 + 视觉锚点</figcaption></figure>
    </div>
    <div class="narr">创意本质就是"重新组合并反复试错的过程"。实际并没有这么顺，是经历不断试错调整才解决的——这里只是把思路捋清楚地讲出来。</div>
  </div>

  <div class="card reveal">
    <div class="case-head"><span class="case-tag">案例 05</span><h3 style="margin:0">血月异变·吸血鬼主题 · 统一闭环<span class="slide-ref">P59</span></h3></div>
    <p style="margin-top:14px">轻量化叙事：<em>"维多利亚哥特古堡中，X 博士借助猩红之泪能量与黄铜科技，改造复活了吸血鬼之王。"</em>　美学基调：<b>哥特风格 × 黄铜科技 × 猩红能量</b>。</p>
    <div class="gallery land-port reveal">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="tile"><div class="th">场景</div><div class="td">城堡外铺满猩红之泪染红的花海，顶楼炸开的实验室露出机械装置+猩红特效，成为地标。</div></div>
        <div class="tile"><div class="th">BOSS</div><div class="td">吸血鬼之王大半身体被机械义肢改造，呼应"科技改造"设定；第二形态红色光效加强。</div></div>
        <div class="tile"><div class="th">闭环</div><div class="td">场景、角色、玩法围绕同一核心逻辑展开，构建"自洽的沉浸感"。</div></div>
      </div>
      <figure class="fig"><img src="assets/web/p59_0.jpg" alt="吸血鬼BOSS" loading="lazy"><figcaption><span class="pg">P59</span>吸血鬼之王：机械义肢改造</figcaption></figure>
    </div>
    <div class="narr">主题与玩法的统一，本质是为玩家构建"自洽的沉浸感"——当一切围绕同一核心逻辑展开，玩家才会相信这个游戏世界，愿意投入时间探索。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🎨</span>玩法机制美术包装 · 同机制多体验<span class="slide-ref">P60-63</span></h3>
    <p>设计框架：先提炼核心机制，再从<b>外观样式 + 动态表现 + 技能效果</b>三维度整体设计，匹配主题基调。机制种类有限，美术包装可有效避免同质化。</p>
    <figure class="fig vid reveal" style="margin-top:18px"><span class="vtag">▶ 自杀小队 位移技能.mp4</span><img src="assets/web/p61_0.jpg" alt="位移技能" loading="lazy"><figcaption><span class="pg">P61</span>美术创造多样化体验——同一"位移机制"的不同视觉表现</figcaption></figure>
    <div class="grid g4" style="margin-top:18px">
      <div class="tile"><div class="th">小丑女</div><div class="td">钩索勾住飞行器，荡秋千式位移</div></div>
      <div class="tile"><div class="th">喷气背包</div><div class="td">多次短途位移</div></div>
      <div class="tile"><div class="th">鲨鱼</div><div class="td">凌空跳跃多段位移</div></div>
      <div class="tile"><div class="th">回旋镖</div><div class="td">扔出后瞬移到回旋镖位置</div></div>
    </div>
    <div class="divider"></div>
    <p><b>魔法植物主题·弓箭案例：</b>设计语言=植物枝干+花卉+轻魔法。同一"远程武器"机制衍生三款箭头——</p>
    <div class="gallery port-land reveal">
      <figure class="fig"><img src="assets/web/p62_0.jpg" alt="魔法弓箭" loading="lazy"><figcaption><span class="pg">P62</span>魔法植物弓箭：枝干造型 + 花瓣装饰</figcaption></figure>
      <div style="display:flex;flex-direction:column;gap:12px;justify-content:center">
        <div class="tile"><div class="th" style="color:var(--green)">范围伤害</div><div class="td">尖刺箭头，炸开散落尖刺</div></div>
        <div class="tile"><div class="th" style="color:var(--green)">范围减速</div><div class="td">琥珀箭头，地面粘液减速</div></div>
        <div class="tile"><div class="th" style="color:var(--green)">范围控制</div><div class="td">花瓣箭头，花粉屏障阻碍移动</div></div>
      </div>
    </div>
    <figure class="fig reveal"><img src="assets/web/p63_0.jpg" alt="宝箱机制" loading="lazy"><figcaption><span class="pg">P63</span>同一宝箱机制：蒸汽时代 vs 科幻场景级——美术拉开等级差异</figcaption></figure>
    <div class="narr">同样是宝箱机制，蒸汽时代做成多层展开+蒸汽音效的中低级宝箱，科幻主题则升级为<b>场景级别</b>的能量传动装置——美术包装能直观拉开机制等级差异。</div>
  </div>
 </div>
</section>`;

const C5 = `
<!-- ===== 第五章 团队转型 ===== -->
<section class="chapter" id="c5">
 <div class="wrap">
  <div class="ch-head reveal"><div class="ch-num">05</div>
    <div class="ch-titles"><div class="ch-kicker">Transformation</div><h2>团队转型与流程优化</h2></div></div>
  <p class="ch-intro reveal">一套有效的方法论，需要高效的团队协作才能落地。</p>

  <div class="card reveal">
    <h3><span class="ic">🔄</span>团队定位转变 · 从执行到共创<span class="slide-ref">P65</span></h3>
    <div class="vs reveal">
      <div class="vs-col bad"><h4>转型前 · 美术执行</h4><ul>
        <li>被动接零散需求，仅完成基础视觉产出</li><li>未参与全局设计，设计无底层逻辑支撑</li>
        <li>存在"硬设计"问题</li><li>关卡规划脱离主题特征</li></ul></div>
      <div class="vs-mid"><span>→</span></div>
      <div class="vs-col good"><h4>转型后 · 体验共创</h4><ul>
        <li>前置参与版本内容规划、全盘统筹</li><li>搭建标准化美术包装框架</li>
        <li>轻量化叙事、概念先行定调全版本</li><li>深度参与玩法机制与关卡环节</li></ul></div>
    </div>
    <div class="narr">有效保证"视觉 + 玩法 + 叙事"三维度的统一一致，玩家体验完整性得到全面提升。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">⏱</span>协作流程升级 · 多节点共创<span class="slide-ref">P66</span></h3>
    <div class="vs reveal">
      <div class="vs-col bad"><h4>BEFORE · 线性单向</h4><ul>
        <li>策划提需求 → 美术做需求</li><li>沟通节点极少，方向调整后知后觉</li>
        <li>一处改动牵连场景/登录图/大厅/UI 全套返工</li></ul></div>
      <div class="vs-mid"><span>→</span></div>
      <div class="vs-col good"><h4>NOW · 多节点共创</h4><ul>
        <li>需求前对版本内容全盘思考</li><li>关键节点双方对齐脑暴，PM 单独排期把控</li>
        <li>排期并行，融合两个团队的想法与创意</li></ul></div>
    </div>
    <div class="pullquote" style="margin-top:24px">
      <div class="q" style="font-size:clamp(16px,2.3vw,22px)">实现策划美术 1+1&gt;2 的效果，<br>拉升协作效率与团队满意度。</div></div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">📊</span>玩家情感体验曲线<span class="slide-ref">P70</span></h3>
    <div class="chart reveal">
      <svg viewBox="0 0 900 340" style="width:100%;height:auto" id="emoSvg">
        <defs><linearGradient id="emoFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(255,154,60,.35)"/><stop offset="100%" stop-color="rgba(255,154,60,0)"/>
        </linearGradient></defs>
        <line x1="60" y1="280" x2="860" y2="280" stroke="#2a3142" stroke-width="1.5"/>
        <line x1="60" y1="40" x2="60" y2="280" stroke="#2a3142" stroke-width="1.5"/>
        <text x="18" y="58" fill="#6a7488" font-size="13">情感</text>
        <text x="800" y="300" fill="#6a7488" font-size="13">时间 →</text>
        <path id="emoArea" d="M60,250 C140,100 200,90 260,128 C320,162 360,182 420,172 C480,162 520,156 580,98 C640,48 720,62 860,78 L860,280 L60,280 Z" fill="url(#emoFill)" opacity="0"/>
        <path id="emoPath" d="M60,250 C140,100 200,90 260,128 C320,162 360,182 420,172 C480,162 520,156 580,98 C640,48 720,62 860,78" fill="none" stroke="#ff9a3c" stroke-width="3" stroke-linecap="round"/>
        <g font-size="12" fill="#9fa8be">
          <circle cx="260" cy="128" r="6" fill="#ffc06a"/><text x="196" y="112">主题视频/界面期待</text>
          <circle cx="420" cy="172" r="5" fill="#6a7488"/><text x="378" y="200">界面期待回落</text>
          <circle cx="580" cy="98" r="7" fill="#ff5d6c"/><text x="556" y="80">进入主题场景</text>
          <circle cx="830" cy="78" r="8" fill="#46d9d0"/><text x="700" y="62">玩法探索·最强沉浸</text>
        </g>
      </svg>
    </div>
    <div class="narr">通过系统界面 → 战斗内主题内容的层层递进传递，精准把控玩家情感节奏，让大家在整个版本体验中有清晰的情感起伏，收获更有记忆点的游玩感受。</div>
  </div>

  <div class="card reveal">
    <h3><span class="ic">🗺</span>主题版本 POI 包装流程规范<span class="slide-ref">P72</span></h3>
    <div class="flow reveal">
      <div class="step"><h5>背景分析</h5><p>主题玩法核心背景深度分析</p></div>
      <div class="step"><h5>发散脑暴</h5><p>关键词提炼</p></div>
      <div class="step"><h5>构建世界观</h5><p>清晰的叙事</p></div>
      <div class="step"><h5>环境规划</h5><p>人文/自然环境布局</p></div>
      <div class="step"><h5>概念创意</h5><p>主视觉与视觉层级</p></div>
      <div class="step"><h5>调研+法务</h5><p>CE/UA 排查偏差与风险</p></div>
      <div class="step"><h5>合入落地</h5><p>整合方案推进落地</p></div>
    </div>
  </div>
 </div>
</section>

<!-- ===== 总结 ===== -->
<section id="end">
 <div class="wrap">
  <div class="ch-head reveal" style="justify-content:center">
    <div class="ch-titles" style="text-align:center;width:100%">
      <div class="ch-kicker" style="text-align:center">Conclusion</div>
      <h2 style="text-align:center">总　结</h2></div></div>
  <p class="ch-intro reveal" style="text-align:center;margin:0 auto 30px">背景介绍 → 问题复盘 → 竞品分析 → 建立体系 → 案例分享 → 团队优化</p>

  <div class="pullquote reveal">
    <div class="q">美术从来不是游戏换皮的工具，<br>而是和玩法、叙事共创体验的关键环节。</div>
    <div class="src">美术是游戏体验的第一入口 ——《游戏设计艺术》</div>
  </div>

  <div class="end-three reveal">
    <div class="et"><div class="en">核心 01</div><h4>以玩家体验为目标</h4><p>不做自嗨的设计，一切回归玩家能看懂、能沉浸、能记住。</p></div>
    <div class="et"><div class="en">核心 02</div><h4>用系统方法代替灵感</h4><p>让创意能稳定产出，而非靠单点的灵感爆发。</p></div>
    <div class="et"><div class="en">核心 03</div><h4>美术·策划·运营共创</h4><p>而不是单向执行，三方一起为体验负责。</p></div>
  </div>

  <div class="card reveal" style="margin-top:34px;text-align:center;background:linear-gradient(135deg,rgba(255,154,60,.08),rgba(91,155,255,.05))">
    <p style="font-size:16px;color:var(--txt2)">AI 已能完成一些基础美术工作，但它替代不了的是——<b>理解玩家需求、串联玩法逻辑、让玩家体验更完整</b>的综合能力。这正是我们作为游戏创作者的核心竞争力：我们不只是在做一张设计图，而是在设计一个让玩家能看懂、能沉浸、能记住的虚拟游戏体验。</p>
  </div>

  <div class="thanks reveal">感谢大家 🙏</div>
  <div class="thanks-sub reveal">踩坑经验分享 · 欢迎私下交流探讨</div>
 </div>
</section>`;

/* ===== 注入 + 初始化 ===== */
document.getElementById('content').innerHTML = C1 + C2 + C3 + C4 + C5;
bindReveal();
animCount();
updateNav();

/* 情感曲线描边动画 */
const emoObserver=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){
  const path=document.getElementById('emoPath'),area=document.getElementById('emoArea');
  if(path){const len=path.getTotalLength();
    path.style.strokeDasharray=len;path.style.strokeDashoffset=len;
    path.style.transition='stroke-dashoffset 2.2s ease';
    requestAnimationFrame(()=>{path.style.strokeDashoffset=0});
    setTimeout(()=>{area.style.transition='opacity 1s ease';area.style.opacity=1},1400);}
  emoObserver.disconnect();}})},{threshold:.4});
const emoEl=document.getElementById('emoSvg');if(emoEl)emoObserver.observe(emoEl);
