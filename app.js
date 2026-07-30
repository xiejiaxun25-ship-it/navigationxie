const STORAGE_KEY='personal-navigation.shortcuts.v1';const PORTRAIT_KEY='personal-navigation.portrait.v1';const DEFAULT_PORTRAIT='assets/portrait-default.png';
const DEFAULT_SHORTCUTS=[
 {id:'github',name:'GitHub',url:'https://github.com/',logo:'https://github.com/favicon.ico'},
 {id:'vercel',name:'Vercel',url:'https://vercel.com/',logo:'assets/vercel-icon.png'},
 {id:'doubao',name:'豆包',url:'https://www.doubao.com/',logo:'https://lf-flow-web-cdn.doubao.com/obj/flow-web-cdn/doubao/favicon.ico'},
 {id:'lovart',name:'Lovart',url:'https://www.lovart.ai/',logo:'https://www.lovart.ai/favicon.ico'},
 {id:'pqjc',name:'赔钱加速器',url:'https://dash.pqjc.site/dashboard',logo:'https://dash.pqjc.site/favicon.ico'},
 {id:'xtyooo',name:'夏天中转站',url:'https://am.xtyooo.top',logo:'https://am.xtyooo.top/favicon.ico'},
 {id:'google',name:'Google',url:'https://www.google.com/',logo:'https://www.google.com/favicon.ico'},
 {id:'translate',name:'谷歌翻译',url:'https://translate.google.com/',logo:'https://translate.google.com/favicon.ico'},
 {id:'chatgpt',name:'ChatGPT',url:'https://chatgpt.com/',logo:'https://chatgpt.com/favicon.ico'},
 {id:'qzone',name:'QQ空间',url:'https://qzone.qq.com/',logo:'https://qzone.qq.com/favicon.ico'},
 {id:'photopea',name:'在线 PS',url:'https://www.photopea.com/',logo:'https://www.photopea.com/favicon.ico'},
 {id:'removalai',name:'一键抠图',url:'https://removal.ai/upload/',logo:'https://removal.ai/favicon.ico'}
];
DEFAULT_SHORTCUTS.push(
 {id:'netease-music',name:'网易云音乐',url:'https://music.163.com/',logo:'https://music.163.com/favicon.ico'},
 {id:'xiaohongshu',name:'小红书',url:'https://www.xiaohongshu.com/',logo:'https://www.xiaohongshu.com/favicon.ico'},
 {id:'youtube',name:'YouTube',url:'https://www.youtube.com/',logo:'https://www.youtube.com/favicon.ico'}
);
function faviconFor(url){try{const host=new URL(url).hostname;return `https://www.google.com/s2/favicons?domain=${host}&sz=128`}catch{return ''}}
function normalizeUrl(v){const s=v.trim();return s&&/^https?:\/\//i.test(s)?s:s?`https://${s}`:''}function getInitial(n){return Array.from(n.trim())[0]||'?'}function parseStoredShortcuts(raw){try{const x=JSON.parse(raw);return Array.isArray(x)&&x.every(i=>i&&typeof i.name==='string'&&typeof i.url==='string')?x:null}catch{return null}}function readShortcuts(){const saved=parseStoredShortcuts(localStorage.getItem(STORAGE_KEY));if(!saved)return DEFAULT_SHORTCUTS.map(x=>({...x}));const map=new Map(saved.map(x=>[x.id,x]));DEFAULT_SHORTCUTS.forEach(x=>{if(!map.has(x.id))map.set(x.id,{...x});else if(x.id==='doubao')map.get(x.id).logo=x.logo});return [...map.values()]}function save(x){localStorage.setItem(STORAGE_KEY,JSON.stringify(x))}function domain(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch{return u}}
function render(items,query=''){const grid=document.querySelector('#shortcut-grid');grid.replaceChildren();items.filter(x=>!query||x.name.toLowerCase().includes(query.toLowerCase())||domain(x.url).includes(query.toLowerCase())).forEach(item=>{const node=document.querySelector('#shortcut-template').content.cloneNode(true),link=node.querySelector('.shortcut-link'),avatar=node.querySelector('.avatar'),img=node.querySelector('img');link.href=item.url;node.querySelector('.shortcut-name').textContent=item.name;node.querySelector('.initial').textContent=getInitial(item.name);if(item.logo){img.src=item.logo;img.addEventListener('error',()=>avatar.classList.add('fallback'),{once:true})}else avatar.classList.add('fallback');node.querySelector('.delete').addEventListener('click',()=>{if(confirm('确定删除这个网址吗？')){const next=readShortcuts().filter(x=>x.id!==item.id);save(next);render(next,document.querySelector('#search').value)}});grid.append(node)})}
function init(){const items=readShortcuts();if(!items.some(x=>x.id==='doubao')){items.push({id:'doubao',name:'豆包',url:'https://www.doubao.com/',logo:'https://lf-flow-web-cdn.doubao.com/obj/flow-web-cdn/doubao/favicon.ico'});save(items)}render(items);const portrait=document.querySelector('#portrait'),savedPortrait=localStorage.getItem(PORTRAIT_KEY);if(savedPortrait){portrait.src=savedPortrait;portrait.classList.add('ready')}document.querySelector('#change-portrait').onclick=()=>document.querySelector('#portrait-input').click();document.querySelector('#portrait-input').onchange=e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{localStorage.setItem(PORTRAIT_KEY,reader.result);portrait.src=reader.result;portrait.classList.add('ready');document.querySelector('.portrait-fallback').style.display='none'};reader.readAsDataURL(file)};document.querySelector('#search').oninput=e=>render(readShortcuts(),e.target.value);const dialog=document.querySelector('#site-dialog');document.querySelector('#open-dialog').onclick=()=>dialog.showModal();document.querySelector('#site-form').onsubmit=e=>{e.preventDefault();const name=document.querySelector('#site-name').value.trim(),url=normalizeUrl(document.querySelector('#site-url').value),logo=document.querySelector('#site-logo').value.trim()||faviconFor(url);if(!name||!url)return;const next=readShortcuts();next.push({id:crypto.randomUUID(),name,url,logo});save(next);render(next);e.target.reset();dialog.close()}}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',init);if(typeof module!=='undefined')module.exports={normalizeUrl,getInitial,parseStoredShortcuts,DEFAULT_SHORTCUTS};
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{const p=document.querySelector('#portrait');if(p&&!localStorage.getItem(PORTRAIT_KEY)){p.src=DEFAULT_PORTRAIT;p.classList.add('ready')}});
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{document.title='\u6c5b\u306e\u5bfc\u822a';const title=document.querySelector('.hero h1');if(title)title.textContent='\u6c5b\u306e\u5bfc\u822a'});
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{const frame=document.querySelector('.portrait-frame');const oldPortrait=document.querySelector('#portrait');const fallback=document.querySelector('.portrait-fallback');const changer=document.querySelector('#change-portrait');if(frame){frame.style.background="url('assets/portrait-composite.png') center/contain no-repeat";frame.style.aspectRatio='1.78'}if(oldPortrait)oldPortrait.style.display='none';if(fallback)fallback.style.display='none';if(changer)changer.style.display='none'});







if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{const frame=document.querySelector('.portrait-frame');if(frame)frame.style.transform='scale(1.5)';});
