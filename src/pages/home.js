import { chapters } from '../data/chapters.js';
import { friends, newFriends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.hero.eyebrow}</p>
      <h1 class="hero__title">${site.hero.titleA}<br /><span class="hero__name">${site.hero.titleB}</span></h1>
      <p class="hero__subtitle">${escapeHTML(site.hero.subtitle)}</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 打开我的成长日记</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随机读一个故事</button>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${site.storyCount}</strong><span>篇成长日记</span></div>
        <div><strong>${site.chapterCount}</strong><span>个故事章节</span></div>
        <div><strong>${site.friendCount}</strong><span>个好朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="于佳宜背着包站在九月开学的南江大学东门，桂花初开，穿迷彩服的新生从梧桐道上跑过，晨光把路面照成蜂蜜色" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} ${site.hero.stickerTop}</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} ${site.hero.stickerBottom}</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“${escapeHTML(site.hero.quote)}”</p>
        <span>—— ${site.hero.quoteBy}</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>${site.intro.heading}</h2>
        <p>${escapeHTML(site.intro.lead)}</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · ${joye.age}</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识 402 的室友和校报的新人 ${icon('arrowRight')}</a>
        </div>
      </div>
      <div class="hero__stats intro__meta" aria-label="这一册的时间和地点">
        ${site.intro.meta.map((item) => `<div><strong>${item.value}</strong><span>${item.label}</span></div>`).join('')}
      </div>
    </section>
  `;
};

const newFriendFeature = () => {
  return `
    <section class="section intro intro--reverse" id="baby">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>校报的新人</p>
        <h2>那个骑旧二八自行车的女孩，叫祝小满</h2>
        <p>她是大一新生，皖南小城长大，家里开小卖部，报到那天骑着一辆外公的旧二八自行车，车筐里塞着一床被子和一袋橘子。校报面试的时候，一屋子人被她的回答说得安静了两秒：我想写那些没人问的人。她写稿像小钢炮，快、猛、错别字一抓一把；她把“听说”写进过稿子，害得报纸登出一块更正，哭了一晚上，第二天抱着一摞采访本站在编辑部：佳宜姐，我重写。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset('images/scenes/newsroom.webp')}" alt="校报编辑部的旧木桌前，一个扎低马尾的女生趴在摊开的采访本上睡着了，桌角放着一袋橘子、一支红笔和一杯凉了的茶" width="1024" height="768" loading="lazy" />
          <figcaption>编辑部 · 祝小满睡着的沙发</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:#C07A3E;--tag-soft:#FAEFE2">大一 · 校报新干事</span>
          <h3>采访本卷着边的那一个</h3>
          <p>她骑那辆二八自行车穿过整座校园，车铃一响，整条路都给她让。第一次独立采访，她把修表师傅聊了四十分钟，回来本子上记满了别人不要的细节：师傅的手抖、柜台上的一层灰、说到儿子时的停顿。每一页边角都卷着，因为她总往口袋里塞。她有一个小本子专门记“没问出口的问题”，每周五翻一遍。</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“佳宜姐，这个人的话，可好听了。”</p>
          </blockquote>
          <ul class="trait-list" aria-label="祝小满的关键词">
            <li>骑车穿过整座校园</li><li>采访本卷着边</li><li>说话带“可”</li><li>错字连篇但认错干脆</li><li>截稿夜睡在沙发上</li>
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>让不愿意开口的人开口：蹲下来跟老人说话，帮摊主收一次碗，先递纸巾再递问题；写稿快得像跑，一遍就能成个粗坯。</p></div>
            <div><span>还在练习</span><p>把“听说”变成“看见”，把错别字查到最后一个，把“对不起”说完整——写完更正启事那天，她学会了第三条。</p></div>
          </div>
          <a class="text-link" href="#/stories/14">读《更正》 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>新朋友，新圈子</p>
        <h2>402 的灯，编辑部的夜</h2>
        <p>她们住同一间宿舍，走不同的方向：一个在电视台出镜，一个在通宵教室画分镜，一个在暗房洗照片；四叶草的老朋友在几百公里外，只在周日晚八点的屏幕里出现。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--five">
      ${[...friends, newFriends[0]]
        .map(
          (friend) => `
        <a class="character-card" href="#/characters" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>${site.storyCount} 篇小日记</p>
        <h2>整个学期，一眼看见</h2>
        <p>从九月一日开学，到一月十六日的腊月。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="${site.storyCount} 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个名字开始</strong>
        <p>如果你不知道从哪里读起，可以按顺序，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>站台、老槐树和腊月，都在学期的尾巴上</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>大二上学期，五段新路</h2>
      <p>桂子、老街、长夜、冬至、归途——每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const timeline = () => `
  <section class="section timeline-section">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>成长时间线</p>
      <h2>从九月的开学，到腊月的年</h2>
      <p>一个学期不长，但足够把一个人重新装配一遍：从九月迎新摊位上那声“学姐”，到腊月初三家里飘出的第一锅年糕香；从一张要拆的老街名单，到一块登在头版的更正启事。</p>
    </div>
    <ol class="timeline">
      ${chapters
        .map(
          (chapter) => `
        <li class="timeline__item" style="--timeline-color:${chapter.color}">
          <span class="timeline__dot">${String(chapter.id).padStart(2, '0')}</span>
          <div class="timeline__content">
            <span class="timeline__date">${chapter.dateRange}</span>
            <h3><a href="#/chapters/${chapter.id}">${chapter.title}</a></h3>
            <p>${chapter.theme}</p>
            <span class="timeline__range">第 ${chapter.range} 篇</span>
          </div>
        </li>
      `
        )
        .join('')}
    </ol>
  </section>
`;

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>家里和学校，各有一盏灯</h2>
      <p>家里是五年级的问题本第十七册和攒着买高铁票的铁盒；学校里是 402 的四张桌子和校报编辑部亮到深夜的那盏灯。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/play-mat.webp')}" alt="客厅的地垫上，五年级的小男孩举着一张画了高铁和月亮的纸，旁边放着问题本第十七册和一个装着零钱的铁盒" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在家里</span>
          <h3>两个学生，两个城市</h3>
          <p>姐姐在南江读大二，弟弟在小学五年级。他问大学是不是比五年级还大，他把姐姐寄来的报纸剪下来压在语文书里，他攒了一铁盒零钱，算一张去南江的高铁票还要多少钱。</p>
          <a class="text-link" href="#/stories/35">读《腊月》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/dorm-402.webp')}" alt="梅园 7 栋 402 宿舍的四张书桌、四盏台头灯，窗台上摆着饭卡、水杯和一袋抢收进来的袜子，窗外是晾衣绳与校园的灯光" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5F7A57;--tag-soft:#EDF2E8">在学校</span>
          <h3>四张床，一盏灯</h3>
          <p>402 的四张桌子拼起来就是一个饭桌：重庆的辣、苏州的甜、兰州的醋，还有她从家里带来的一袋米。熄灯以后开一盏台头灯，一个写稿，一个画分镜，一个剪照片，一个在群里回“我在”。</p>
          <a class="text-link" href="#/stories/14">读《更正》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>创作手记</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会在更正启事登出来那天说“我不干了”，第二天一早又去编辑部把那块版重排了一遍；会在面试时留下一个错字连篇的新人，晚上又替她把稿子改到十一点半；会在台风夜举着蜡烛巡完整层楼，也会在站台上接过爸爸递来的热豆浆。大二的她正在学一件事：被带着走是运气，带人走是手艺；老街会拆，人得常回去；秋天没有变短，只是叶子落得比去年好看。故事不急着讲道理，只把一天认真记录下来。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>南江大学、梅园 7 栋 402、东门那两公里的梧桐道、老图书馆的绿罩台灯和散在四座城市的四叶草老队员，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有文学作品的人物关系、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从真实的小事出发</h3>
        <p>一根系在槐树最低那根枝上的红绳、一封写着“这里你不在场”的退稿信、一支笔帽被咬出牙印的红笔。成长很少发生在惊天动地的大事里，更多时候，它藏在你被退回来、又自己改一遍的那一步里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>${site.seriesNote}</strong>
        <p>大学有八个学期：这一册是第三册——从开学升一级，到自己带人；后面还有五个学期在排队。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${joyeIntro()}
        ${newFriendFeature()}
        ${characterCards()}
        ${storyEntrance()}
        ${chapterNav()}
        ${recommendation()}
        ${timeline()}
        ${twoWorlds()}
        ${philosophy()}
      </div>
    </div>
  `
};
