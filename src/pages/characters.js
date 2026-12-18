import { friends, newFriends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { site } from '../data/site.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.appears}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '找步点', owner: '于佳宜 · 南江大学', color: '#A9852D', soft: '#F7F0DC' },
  { name: '拆步', owner: '秦朗 · 省城理工', color: '#567D8C', soft: '#EAF1F3' },
  { name: '记账', owner: '王恒之 · 北京', color: '#4F6B7A', soft: '#F7F0DC' },
  { name: '递手', owner: '何棠 · 省城体院', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识南江大学新闻学 2038 级 1 班的于佳宜、402 宿舍的邱天、温以宁、苏晚，班长陈屿、体育委员邵一舟、校报新人祝小满，还有只在群视频和寒暑假里出现的四叶草老队员，与《佳宜时光》大学篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>四张床，一个群</h1>
            <p class="characters-hero__subtitle">九月一日，于佳宜回到南江。梅园 7 栋 402 的钥匙她已经用了两年，可这一学期门一开，四个人都换了方向：重庆的邱天进了校园电视台，苏州的温以宁组队做广告短片，兰州的苏晚背起了校报的摄影包。新生穿着迷彩从桂花树下跑过，迎新摊位上有人叫她“学姐”；校报面试的桌子后面，坐的是她。四叶草六个人散在四座城市，只在每周日晚八点和寒暑假里出现。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 新集合点：每周日晚八点，群视频</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/1">读《开学》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">那天校门口的桂花刚开，香气一层一层漫过来，像有人在空气里化了一块糖。穿迷彩的新生拖着箱子问路，她抬手一指，忽然想起两年前自己也站在这里。佳宜在校报面试表上写下第一行评语时，写的是：“敢问，就是好苗子。”——这句话，是当年白露写给她的。</p>
          </div>
          <div class="characters-hero__collage" aria-label="402 宿舍与 1 班的朋友们">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 402 · 南江</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">大二的第一课不是听课，是带人。大一她被白露带着走进编辑部，被商老师一句话一句话地改；到了大二，轮到她坐在桌子的另一边：面试新人、分配选题、签版样、担下错误。会写的人走得快，会带人的人才走得远——这句话她写在采访本的第一页。</p>
          <p>1 班四十个人，如今各走各的方向：陈屿把班长做得又稳又松，一二·九合唱临时当指挥；邵一舟四级终于过了，秋运会最后一棒追平半个身位；邱天在校园电视台出镜，风把头发吹满脸也不剪掉；温以宁的广告短片进了复评；苏晚拍下了老街十二户人家的门。校报这边多了一个祝小满——皖南小城来的大一新生，旧二八自行车、卷边的采访本、一抓一把的错别字。老朋友的出场方式没变：四叶草一周一次群视频，寒假在老槐树下重聚。新朋友是每天一起走路的人，老朋友是隔着几百公里也能听出你声音闷的人——两种都得有，大学才立得住。</p>
        </section>

        <section class="profiles" aria-label="402 宿舍、1 班与校报的朋友们">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>上了大学，家里的大人都退到了电话那头。妈妈寄桂花糖，罐口用蜡封住；爸爸在站台接过箱子，先说“沉了”，又说“人也沉了”；奶奶不问成绩，只问“晚饭吃了吗”。身边的大人也换了面孔：方老师办公室的门永远开着，这学期铁盒里换成了薄荷糖；商老师带完这一届就退休，最后一课还在讲他三十年前的一次采访失败；新来的尹老师用一把木尺量版样，量得学生心里发毛；老图书馆的顾老师把一辈子的借书卡捐了出去；宿管刘阿姨台风夜一层一层巡楼。白露在江州当记者，寄来一封纸信，只有三个字：还行吗。郑老师还在高中带高三，看见更正启事，只回了四个字：认了就好。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/osmanthus.webp')}" alt="九月的大学校园，桂花树开满细碎的金黄花粒，地上落了一层，晨光里有一个女生推着旧自行车走过" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 第七抄</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>人民公园 · 老槐树</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草那张作业纸的第七代抄本：初一写的原版，高一开学定下，高三修订，大一上添了“各自把各自的日子过好”，大一下添了“寒暑假必聚，能到的都到”，大二上又添了一句“到不了的，视频举一下手指”。纸换了六回，条数越改越少，可指头还是那几根：隔着屏幕，也要举一下。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/34">读《老槐树》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>四面八方</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的城市</h2>
            <p>一片在南江的桂花道，一片在省城的跑道，一片在北京的天桥，一片在省城理工的车间。课间十分钟再也跨不过两座城，可每片叶子带的那个词没变：佳宜还是那个找步点的人，何棠递手，恒之记账，秦朗把每一步拆开。新朋友也有自己的词：祝小满敢问，邱天出镜，温以宁把颜色调准，苏晚把光等对，陈屿把事情做完，邵一舟把话问出口。</p>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>从被带着走，到自己带人走</h2>
            <p>从九月一日开学的高铁，写到一月十六日腊月的第一锅年糕。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
