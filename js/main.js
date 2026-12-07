/* ========== 本地图片（images/1.jpg ~ images/5.jpg） ==========
   u(1) → images/1.jpg …… 想换图直接改这里的文件名即可 */
const u = n => `images/${n}.jpg`;

/* =====================================================================
   图片数据总表 —— 每个页面 / 模块各占一份，互不共享、互不影响
   ---------------------------------------------------------------------
   IMG_HERO            首屏整幅背景
   IMG_ABOUT           关于页右侧大图
   IMG_BAND            影像区块的播放器底图
   IMG_TAB_1 … 6       关于页 6 个技能 Tab 的组图
   IMG_PHOTOS          影像页缩略图
   改哪个页面就只改对应这一份，不会牵动其它页面。
   ===================================================================== */
const IMG_HERO  = 'images/首屏大图.jpg';
const IMG_ABOUT = 'images/1.jpg';
const IMG_BAND  = u(5);

/* --- 关于页 · Tab 1 建模装置 / 三维渲染 --- */
const IMG_TAB_1 = [
  {src:u(2), cap:'主装置体块推演', sub:'Concept Model', note:'确认了空间中最核心的视觉焦点。三组体块以不同高度悬垂，让观众的行走自然形成停顿节奏。'},
  {src:u(3), cap:'空间尺度与人流动线', sub:'Scale Study', note:'以 1:50 的比例反复校核通道宽度，保证两人并行时不产生拥挤感。'},
  {src:u(4), cap:'材质与光影测试', sub:'Material Test', note:'对比了五种板材的透光率，最终选择半透亚克力，让装置在暗场中自带微弱内发光。'},
  {src:u(5), cap:'现场搭建实景', sub:'On Site', note:'两天搭建完成，实际效果与渲染图的误差控制在 3% 以内。'}
];

/* --- 关于页 · Tab 2 海报 / 宣传册 --- */
const IMG_TAB_2 = [
  {src:'images/project-02/1.jpg', cap:'主视觉海报系列', sub:'Poster Series', note:'三款海报共用同一套轮廓语汇，通过留白比例区分主次，远看是一组，近看各有性格。'},
  {src:'images/project-02/5.jpg', cap:'宣传册版式设计', sub:'Brochure', note:'24 页的编辑逻辑：每四页一个呼吸节点，让图文密度始终保持可读。'},
  {src:'images/project-02/7.jpg', cap:'导览手册内页', sub:'Guidebook', note:'以 12 栏栅格承载导览信息，观众单手持有时也能顺畅阅读。'},
  {src:'images/project-02/9.jpg', cap:'物料延展与输出', sub:'Print', note:'选用 120g 本白纸与单色专色印刷，在控制成本的同时保留纸感。'}
];

/* --- 关于页 · Tab 3 展会配套产品 --- */
const IMG_TAB_3 = [
  {src:u(4), cap:'衍生产品概念稿', sub:'Concept', note:'从门票、徽章到限定印刷品，统一在展览的色彩与材质语言之内。'},
  {src:u(5), cap:'打样与工艺确认', sub:'Prototype', note:'打样三轮后确定表面处理工艺，单件成本压缩到预算线以内。'},
  {src:u(1), cap:'成品陈列效果', sub:'Final', note:'成品与展陈空间保持同一材质逻辑，观众可以把展览记忆带回家。'}
];

/* --- 关于页 · Tab 4 展厅触控 UI --- */
const IMG_TAB_4 = [
  {src:u(5), cap:'首页导航界面', sub:'Home', note:'暗色低干扰界面，入口控制在三个以内，观众三秒内即可做出选择。'},
  {src:u(1), cap:'作品详情页', sub:'Detail', note:'大字号远距离可读性，站在两米外也能看清标题层级。'},
  {src:u(2), cap:'时间轴导览', sub:'Timeline', note:'以横向时间轴串联展览线索，滑动手感按指尖尺度调校。'},
  {src:u(3), cap:'现场触控终端', sub:'Kiosk', note:'按钮热区全部落在单手可达范围，并配有内容后台便于运营方自行替换。'}
];

/* --- 关于页 · Tab 5 AI 短片 --- */
const IMG_TAB_5 = [
  {src:u(1), cap:'分镜与镜头设计', sub:'Storyboard', note:'两分半的时长内完成一次完整的情绪起落，共 18 个镜头。'},
  {src:u(2), cap:'生成画面调试', sub:'AI Frame', note:'生成画面与实拍素材交叉剪辑，统一压暗后保留颗粒感。'},
  {src:u(3), cap:'大屏循环版本', sub:'Loop', note:'做了首尾无缝处理，可在展厅大屏上长时间循环播放。'}
];

/* --- 关于页 · Tab 6 空间摄影 --- */
const IMG_TAB_6 = [
  {src:'images/project-04/2.jpg', cap:'布展过程记录', sub:'Process', note:'尽量不干预现场，用自然光记录装置被逐一组装的过程。'},
  {src:'images/project-04/11.jpg', cap:'开展现场纪实', sub:'Opening', note:'克制、冷静的镜头语言，还原空间原本的秩序感。'},
  {src:'images/project-04/16.jpg', cap:'空间细节特写', sub:'Detail', note:'聚焦于材料接缝与反光，这些细节在成品图中常被忽略。'},
  {src:'images/project-04/20.jpg', cap:'档案影像整理', sub:'Archive', note:'按时间、空间、物件三条线索归档，便于后续复用。'}
];

/* --- 影像页 · 空间摄影缩略图 --- */
const IMG_PHOTOS = [
  {src:u(4), cap:'展厅入口 · 夜场', sub:'Entrance', note:'夜场时入口只留一盏低位灯，把观众从街道的亮度缓慢过渡到展厅的暗。'},
  {src:u(5), cap:'主展区 · 光井', sub:'Light Well', note:'顶部的方形光井是唯一的自然光源，随时间在地面画出一条移动的光带。'},
  {src:u(4), cap:'装置细节 · 接缝', sub:'Joint', note:'刻意保留的接缝痕迹，让装置看起来像是被使用过，而非刚出厂。'},
  {src:u(5), cap:'休息区 · 长椅', sub:'Bench', note:'长椅的尺度按两人并坐设计，是整条动线中唯一的减速点。'},
  {src:u(4), cap:'走廊 · 视线尽头', sub:'Corridor', note:'走廊尽头只放一件作品，用距离换取观看时的专注。'},
  {src:u(5), cap:'撤展前 · 空场', sub:'Empty', note:'撤展前拍下的空场，空间重新回到最初的安静状态。'}
];

/* ========== 数据一：关于页 6 个技能（Tab） ==========
   替换说明：title 标题 / desc 简介 / images 组图（src 图片、cap 说明、sub 英文小标） */
const SKILLS = [
  {
    cn:'三维空间与数字建模', en:'Modeling',
    title:'三维空间与数字建模',
    desc:'空间搭建与数字资产建构，呈现几何逻辑与材质质感。',
    images: IMG_TAB_1
  },
  {
    cn:'视觉传达与平面设计', en:'Graphic',
    title:'视觉传达与平面设计',
    desc:'构建品牌视觉与版式秩序，以图文传达核心信息。',
    images: IMG_TAB_2
  },
  {
    cn:'交互终端与界面体验', en:'UI / UX',
    title:'交互终端与界面体验',
    desc:'界面设计与交互原型推演，探索流畅的人机连接。',
    images: [
      {src:'images/project-03/1.jpg', cap:'现场大屏交互实景', sub:'Kiosk', note:'针对展厅大屏调整信息尺寸与操作热区，使界面清晰易读、便于操作。'},
      {src:'images/project-03/2.jpg', cap:'界面细节', sub:'Detail', note:'大字号远距离可读性，站在两米外也能看清标题层级。'},
      {src:'images/project-03/7.jpg', cap:'交互原型 01', sub:'Prototype', note:'界面设计与交互原型推演，探索流畅的人机连接。'},
      {src:'images/project-03/8.jpg', cap:'交互原型 02', sub:'Prototype', note:'通过点击热区与页面跳转，验证信息架构与操作路径。'}
    ]
  },
  {
    cn:'影像捕捉与纪实摄影', en:'Film / Photo',
    title:'影像捕捉与纪实摄影',
    desc:'光影记录空间与人物，留存具叙事感的视觉档案。',
    images: [
      {src:'images/project-04/2.jpg', cap:'布展过程记录', sub:'Process', note:'尽量不干预现场，用自然光记录装置被逐一组装的过程。'},
      {src:'images/project-04/11.jpg', cap:'开展现场纪实', sub:'Opening', note:'克制、冷静的镜头语言，还原空间原本的秩序感。'},
      {src:'images/project-04/15.jpg', cap:'光影细节', sub:'Detail', note:'聚焦于材料接缝与反光，这些细节在成品图中常被忽略。'},
      {src:'images/project-04/19.jpg', cap:'档案影像整理', sub:'Archive', note:'按时间、空间、物件三条线索归档，便于后续复用。'}
    ]
  }
];

/* ========== 首页作品卡片：独立页面与封面映射 ========== */
const PROJECTS = [
  {
    num:'I.', tag:'01 / 04', core:true, cover:'images/project-01/1.jpg', page:'project-01.html',
    title:'三维空间与数字建模', en:'Installation', year:'2024 — 01',
    desc:'场景搭建 · 数字资产 · 材质渲染'
  },
  {
    num:'II.', tag:'02 / 04', core:false, cover:'images/project-02/5.jpg', page:'project-02.html',
    title:'视觉传达与平面设计', en:'Graphic', year:'2024 — 03',
    desc:'品牌视觉 · 海报系统 · 画册编辑'
  },
  {
    num:'III.', tag:'03 / 04', core:false, cover:'images/project-03/5.jpg', page:'project-03.html',
    title:'交互终端与界面体验', en:'Product / UI', year:'2023 — 11',
    desc:'移动端界面 · 交互原型 · 用户体验'
  },
  {
    num:'IV.', tag:'04 / 04', core:false, cover:'images/project-04/1.jpg', page:'project-04.html',
    title:'影像捕捉与纪实摄影', en:'Film / Photo', year:'2023 — 09',
    desc:'空间纪实 · 人像摄影 · 后期调色'
  }
];

/* ========== 数据三：影像页空间摄影缩略图 ==========
   图片本身在数据区 IMG_PHOTOS，改那里即可 */
const PHOTOS = IMG_PHOTOS;

/* ================= 渲染：展厅专页卡片 ================= */
const workGrid = document.getElementById('workGrid');
workGrid.innerHTML = PROJECTS.map(p=>`
  <a class="card reveal" href="works/${p.page}" aria-label="查看项目：${p.title}">
    <div class="card-img">
      <img src="${p.cover}" alt="${p.title}" loading="lazy">
      ${p.core ? '<span class="card-tag core">核心项目</span>' : `<span class="card-tag">${p.tag}</span>`}
      <span class="view-hint">View Project</span>
    </div>
    <div class="card-body">
      <h3 class="card-title"><span class="num">${p.num}</span>${p.title}</h3>
      <p class="card-desc">${p.desc}</p>
      <div class="card-meta"><span>${p.en}</span><span>${p.year}</span></div>
    </div>
  </a>`).join('');

/* ================= 渲染：技能列表 ================= */
const skillList = document.getElementById('skillList');
SKILLS.forEach((s,i)=>{
  const li = document.createElement('li');
  li.innerHTML = `<span class="skill-cn">${s.cn}</span><span>${s.en}</span>`;
  li.dataset.index = i;
  li.tabIndex = 0;
  li.addEventListener('click',()=>selectSkill(i));
  li.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();selectSkill(i);} });
  skillList.appendChild(li);
});
/* 默认高亮第一项（不自动打开弹窗） */
skillList.querySelector('li[data-index="0"]').classList.add('active');

/* ============ 通用工具：弹窗开关 + 页面滚动锁 ============ */
function lockBody(on){ document.body.classList.toggle('modal-lock',on); }
function anyModalOpen(){
  return ['skillModal','modal'].some(id=>document.getElementById(id) && document.getElementById(id).classList.contains('open'));
}

/* ============ 第三层：全屏图片预览（可左右切换的滑动画廊） ============ */
const lightbox = document.getElementById('lightbox');
const lbFlow = document.getElementById('lbFlow');
const lbSub = document.getElementById('lbSub');
const lbTitle = document.getElementById('lbTitle');
const lbNote = document.getElementById('lbNote');
const lbCount = document.getElementById('lbCount');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const LB = new Map();   // 容器 → 该容器的图片数据列表

let lbList = [];        // 当前灯箱可切换的图库
let lbIndex = 0;        // 当前第几张
let lbSlides = [];      // 已生成的 slide 节点
let lbDrag = null;

/* 生成所有 slide（中间一张大图，左右各露出相邻几张） */
function lbBuild(){
  lbFlow.innerHTML = lbList.map((it,idx) => `
    <div class="lb-slide" data-i="${idx}">
      <img src="${it.src}" alt="${it.cap || ''}" draggable="false">
    </div>`).join('');
  lbSlides = Array.from(lbFlow.querySelectorAll('.lb-slide'));
  lbSlides.forEach(el => el.addEventListener('click', () => {
    const i = Number(el.dataset.i);
    if(i !== lbIndex) lbShow(i);
  }));
}

/* 按当前序号排布：中间最大最亮，两侧缩小变暗并错位叠在后方 */
function lbLayout(){
  const n = lbList.length;
  if(!n || !lbSlides.length) return;
  const slideW = lbSlides[0].offsetWidth || 400;
  const step = slideW * 0.56;
  lbSlides.forEach((el, idx) => {
    let d = idx - lbIndex;
    if(n > 2){
      if(d > n / 2) d -= n;
      if(d < -n / 2) d += n;
    }
    const abs = Math.abs(d);
    el.style.setProperty('--x', `${d * step}px`);
    el.style.setProperty('--s', d === 0 ? 1 : Math.max(0.55, 1 - abs * 0.18));
    el.style.setProperty('--o', d === 0 ? 1 : Math.max(0, 0.85 - abs * 0.32));
    el.style.zIndex = String(100 - abs);
    el.style.pointerEvents = abs > 2 ? 'none' : '';
    el.classList.toggle('is-active', d === 0);
  });
}

/* 显示第 i 张（循环切换），图片按原始比例 contain 显示、不裁切 */
function lbShow(i){
  if(!lbList.length) return;
  lbIndex = (i + lbList.length) % lbList.length;
  const item = lbList[lbIndex];
  lbSub.textContent   = item.sub || '';
  lbTitle.textContent = item.cap || '';
  lbNote.textContent  = item.note || '';
  lbCount.textContent = `${String(lbIndex+1).padStart(2,'0')} / ${String(lbList.length).padStart(2,'0')}`;
  const single = lbList.length < 2;
  lbPrev.hidden = single;
  lbNext.hidden = single;
  lbCount.hidden = single;
  lbLayout();
}

/* 兼容两种调用：openLightbox(item) 或 openLightbox(list, index) */
function openLightbox(list, i){
  lbList = Array.isArray(list) ? list : [list];
  lbBuild();
  lbShow(typeof i === 'number' ? i : 0);
  lightbox.classList.add('open');
  lockBody(true);
  requestAnimationFrame(lbLayout);   // 打开后再校正一次（此时才有真实宽度）
}
window.addEventListener('resize', () => {
  if(lightbox.classList.contains('open')) lbLayout();
});
function lbGo(dir){ lbShow(lbIndex + dir); }

function closeLightbox(){
  lightbox.classList.remove('open');
  lbList = [];
  if(!anyModalOpen()) lockBody(false);
}
document.getElementById('closeLightbox').addEventListener('click',closeLightbox);
lbPrev.addEventListener('click', e => { e.stopPropagation(); lbGo(-1); });
lbNext.addEventListener('click', e => { e.stopPropagation(); lbGo(1); });
lightbox.addEventListener('click',e=>{
  if(e.target===lightbox || e.target.classList.contains('lb-figure')) closeLightbox();
});

/* 拖拽 / 左右滑动切换（位移超过阈值就翻页） */
(function bindLbDrag(){
  const stage = lightbox.querySelector('.lb-stage');
  if(!stage) return;
  stage.addEventListener('pointerdown', e => {
    if(e.target.closest('.lb-arrow') || e.target.closest('.lb-close')) return;
    lbDrag = {x:e.clientX, moved:false};
    try{ stage.setPointerCapture(e.pointerId); }catch(err){}
  });
  stage.addEventListener('pointermove', e => {
    if(!lbDrag) return;
    if(Math.abs(e.clientX - lbDrag.x) > 40) lbDrag.moved = true;
  });
  stage.addEventListener('pointerup', e => {
    if(!lbDrag) return;
    const dx = e.clientX - lbDrag.x;
    const moved = lbDrag.moved;
    lbDrag = null;
    if(dx < -40) lbGo(1);
    else if(dx > 40) lbGo(-1);
  });
  stage.addEventListener('pointercancel', () => { lbDrag = null; });
})();

/* 键盘 ← → 切换 */
document.addEventListener('keydown', e => {
  if(!lightbox.classList.contains('open')) return;
  if(e.key === 'ArrowLeft'){ e.preventDefault(); lbGo(-1); }
  if(e.key === 'ArrowRight'){ e.preventDefault(); lbGo(1); }
});

/* 给任意图片容器绑定「点击放大」（以该容器的整套图片为图库） */
function bindLightbox(el){
  el.addEventListener('click',e=>{
    const fig = e.target.closest('figure');
    if(!fig) return;
    const list = LB.get(el) || [];
    const idx = Number(fig.dataset.idx);
    const item = list[idx];

    /* 这张图带自己的 shots：点它就用它专属的那一组，从第 1 张开始 */
    if(item && Array.isArray(item.shots) && item.shots.length){
      openLightbox(item.shots, 0);
      return;
    }

    /* 没有 shots：沿用容器那一组，优先按图片地址定位，找不到再按序号 */
    const img = fig.querySelector('img');
    const thumbSrc = img ? img.getAttribute('src') : null;
    let at = idx;
    if(thumbSrc){
      const found = list.findIndex(it => it.src === thumbSrc);
      if(found >= 0) at = found;
    }
    if(!list[at]) at = 0;
    if(list[at]) openLightbox(list, at);
  });
}

/* ============ 技能 → 全屏详情弹窗 ============ */
const skillModal = document.getElementById('skillModal');
const sk = {
  tag:document.getElementById('skTag'),
  title:document.getElementById('skTitle'),
  desc:document.getElementById('skDesc'),
  grid:document.getElementById('skGrid')
};
function selectSkill(i){
  const s = SKILLS[i];
  skillList.querySelectorAll('li').forEach(el=>el.classList.remove('active'));
  const active = skillList.querySelector(`li[data-index="${i}"]`);
  if(active) active.classList.add('active');

  sk.tag.textContent = s.en;
  sk.title.textContent = s.title;
  sk.desc.textContent = s.desc;
  sk.grid.innerHTML = s.images.map((im,idx)=>`
    <figure data-idx="${idx}">
      <img src="${im.src}" alt="${im.cap}" loading="lazy">
      <figcaption><i>${String(idx+1).padStart(2,'0')} — ${im.sub}</i>${im.cap}</figcaption>
    </figure>`).join('');
  LB.set(sk.grid, s.images);
  sk.grid.scrollTop = 0;
  skillModal.querySelector('.work-info').scrollTop = 0;
  skillModal.classList.add('open');
  lockBody(true);
}
function closeSkill(){
  if(lightbox.classList.contains('open')) closeLightbox();
  skillModal.classList.remove('open');
  if(!anyModalOpen()) lockBody(false);
}
document.getElementById('closeSkill').addEventListener('click',closeSkill);
skillModal.addEventListener('click',e=>{ if(e.target===skillModal) closeSkill(); });

/* ============ 影像页 · 摄影网格已移除，视频区由 index.html 单独管理 ============ */

/* ============ 版权弹窗 ============ */
const copyrightModal = document.getElementById('modal');
function openCopyright(){ copyrightModal.classList.add('open'); lockBody(true); }
function closeCopyright(){
  copyrightModal.classList.remove('open');
  if(!anyModalOpen()) lockBody(false);
}
document.getElementById('open-copyright').addEventListener('click',openCopyright);
document.getElementById('close-copyright').addEventListener('click',closeCopyright);
copyrightModal.addEventListener('click',e=>{ if(e.target===copyrightModal) closeCopyright(); });
/* Esc 优先级：先关灯箱，再关当前弹窗 */
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(lightbox.classList.contains('open')){ closeLightbox(); return; }
  if(skillModal.classList.contains('open')){ closeSkill(); return; }
  closeCopyright();
});

/* ============ 单图页面：把数据区里的图写进页面 ============ */
(function bindSingleImages(){
  const heroBg = document.querySelector('.hero-bg');
  if(heroBg && IMG_HERO) heroBg.style.backgroundImage = `url("${IMG_HERO}")`;

  const aboutImg = document.getElementById('aboutImg');
  if(aboutImg && IMG_ABOUT) aboutImg.src = IMG_ABOUT;

  const player = document.querySelector('.player');
  if(player && IMG_BAND) player.style.backgroundImage = `url("${IMG_BAND}")`;
})();

/* ============ 滚动淡入 ============ */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
  });
},{threshold:.12});
document.querySelectorAll('.reveal, .sec-title, .sec-label').forEach(el=>io.observe(el));

/* ============ 导航栏状态 ============ */
const nav = document.getElementById('nav');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled', window.scrollY > 60);
},{passive:true});
