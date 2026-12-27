'use strict';
const pages = CONTENT_DATA.manifest.map(file => CONTENT_DATA.files[file]);
const spine = pages.find(page => page.type === 'spine');
const params = new URLSearchParams(location.search);
const jacket = params.has('wrap');
const story = params.has('story') && !jacket;
const leaves = story ? CONTENT_DATA.story.map((entry, index) => {
  const source = pages.find(p => p.id === entry.id);
  return { ...source, ...entry, page: String(index + 1),
    art: source.art && 'center',
    type: source.art && source.type !== 'poem' ? 'tale' : source.type };
}) : pages.filter(page => page !== spine);

if (story) {
  document.body.classList.add('read-aloud');
  document.title += ' · Read aloud';
  document.querySelector('.shortcuts').innerHTML =
    '<a href="#cover">Cover</a><a href="#crew">Meet the crew</a>' +
    '<a class="mode-link" href="./index.html">Full guide</a>';
}

function escapeHTML(s) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function inline(s) {
  return escapeHTML(s)
    .replace(/\[([^\]]+)\]\(#([a-z-]+)\)/g, '<a href="#$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

function art(page, kind = page.art) {
  return '<img class="art ' + kind + '" src="' + escapeHTML(page.img) + '?v=12' +
    '" alt="' + escapeHTML(page.alt) + '" style="--size:' + (Number(page.width) || 100) + '%">';
}

function contents() {
  return '<nav aria-label="Table of contents">' + leaves.filter(page => page.toc).map(page => {
    const chapter = page.body.match(/^\*\*CHAPTER (\d+)\*\*/);
    return '<a href="#' + page.id + '">' +
      (chapter ? '<b>' + chapter[1] + '</b>' : '') +
      '<span>' + inline(page.label) + '</span><i></i><strong>' + page.page + '</strong></a>';
  }).join('') + '</nav>';
}

function cover(page) {
  const [title, subtitle, aside, author] = page.body.split('\n\n').map(escapeHTML);
  const lines = title.split(/ (Big Wobbly) (Book of) /);
  return art(page, 'full') + '<div class="title"><h1>' +
    lines.map(line => '<span>' + line + '</span>').join(' ') +
    '</h1><p>' + subtitle + '<br>' + aside + '</p><strong>' + author + '</strong></div>';
}

function compose(page) {
  if (page.type === 'cover') return cover(page);
  const blocks = page.body.split(/\n\s*\n/);
  const prefix = [];
  if (page.type === 'dedication') prefix.push(art(page, 'full'));
  if (/^\*\*[A-Z 0-9-]+\*\*$/.test(blocks[0]) && /^\*[^*]+\*$/.test(blocks[1])) {
    prefix.push('<p class="kicker">' + inline(blocks.shift()) + '</p>');
    prefix.push('<h2>' + inline(blocks.shift().slice(1, -1)) + '</h2>');
  }
  const body = blocks.map((block, index) => {
    if (block === '![art]') {
      if (page.type === 'chart') {
        return '<button type="button" aria-haspopup="dialog" aria-label="Enlarge ' +
          escapeHTML(page.label) + '">' + art(page) + '</button>';
      }
      return art(page);
    }
    if (block === '[sketch]') return '<div class="sketch" aria-hidden="true"></div>';
    if (block.startsWith('> ')) return '<aside>' + inline(block.slice(2)) + '</aside>';
    if (block.startsWith('~~ ')) return '<p class="pull">' + inline(block.slice(3)) + '</p>';
    if (block.startsWith('- ')) {
      const items = block.split(/\n- /).map((item, i) => inline(i ? item : item.slice(2)));
      return '<ul><li>' + items.join('</li><li>') + '</li></ul>';
    }
    if (/^\*\*[^*]+\*\*$/.test(block)) {
      if (page.type === 'poem') return story ? '' : '<p class="finish">' + inline(block) + '</p>';
      const level = index === 0 && !prefix.length && !/^\*\*\d+\. /.test(block) ? 'h2' : 'h3';
      return '<' + level + '>' + inline(block.slice(2, -2)) + '</' + level + '>';
    }
    if (page.type === 'poem') {
      const lines = block.split('\n').map(line => '<span>' + inline(line) + '</span>');
      return '<p class="stanza">' + lines.join('\n') + '</p>';
    }
    return '<p>' + inline(block.replaceAll('\n', ' ')) + '</p>';
  });
  if (page.type === 'contents') body.push(contents());
  return prefix.join('') + body.join('');
}

function leaf(page) {
  const el = document.createElement('article');
  el.className = 'leaf';
  el.id = page.id;
  el.setAttribute('aria-label', page.page + '. ' + page.label);
  const showNumber = !story && page.page > 2 && page.type !== 'back-cover';
  const footer = showNumber ? '<footer><a href="#contents" aria-label="Page ' +
    page.page + ', return to contents">' + page.page + '</a></footer>' : '';
  el.innerHTML = '<div class="pg ' + (page.type || '') + ' ' + (page.density || '') +
    '"><div class="copy">' + compose(page) + '</div>' + footer + '</div>';
  return el;
}

const book = document.getElementById('book');
book.replaceChildren();
function spread(...items) {
  const div = document.createElement('div');
  div.className = 'spread' + (items.length === 1 ? ' single' : '');
  div.append(...items);
  book.append(div);
}
if (jacket) {
  document.body.classList.add('jacket');
  const band = document.createElement('div');
  band.className = 'spine';
  band.innerHTML = '<span>' + spine.body.split('\n\n').map(inline).join('</span><span>') + '</span>';
  spread(leaf(leaves.at(-1)), band, leaf(leaves[0]));
  document.querySelector('.shortcuts').innerHTML = '<a href="./index.html">Read the book</a>';
} else {
  spread(leaf(leaves[0]));
  const interior = leaves.slice(1, -1);
  for (let i = 0; i < interior.length; i += 2) spread(...interior.slice(i, i + 2).map(leaf));
  spread(leaf(leaves.at(-1)));
}
// Inspect the original lettering and small movement sequences in place.
const detail = document.getElementById('detail');
for (const item of book.querySelectorAll('.chart button, #stance img, #exit img, #feet img, #stop img, #rules img, #again img, #tricks img')) {
  const figure = item.matches('img') ? item : item.querySelector('img');
  const label = item.closest('.leaf').getAttribute('aria-label').replace(/^\d+\. /, '');
  const openDetail = () => {
    detail.querySelector('strong').textContent = label;
    const pane = detail.querySelector('div');
    const img = document.createElement('img');
    img.src = figure.getAttribute('src');
    img.alt = figure.alt;
    pane.replaceChildren(img);
    detail.showModal();
    pane.scrollTo(0, 0);
  };
  if (item === figure) {
    item.setAttribute('role', 'button');
    item.setAttribute('aria-haspopup', 'dialog');
    item.setAttribute('aria-label', 'Enlarge ' + label + '. ' + figure.alt);
    item.tabIndex = 0;
    item.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openDetail();
      }
    });
  }
  item.addEventListener('click', openDetail);
}
// Re-align a deep link after artwork and local fonts have established their final sizes.
const initialHash = location.hash;
if (initialHash) window.addEventListener('load', async () => {
  await document.fonts.ready;
  if (location.hash === initialHash) document.getElementById(initialHash.slice(1))?.scrollIntoView();
});
