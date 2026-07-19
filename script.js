const categories=[
{key:"motivation",label:"Motivation",icon:"🔥",font:"'Fraunces',serif",weight:"700"},
{key:"love",label:"Love",icon:"❤️",font:"'Cormorant Garamond',serif",weight:"500",italic:true},
{key:"life",label:"Life",icon:"🌿",font:"'DM Serif Text',serif",weight:"400"},
{key:"success",label:"Success",icon:"🏆",font:"'Playfair Display',serif",weight:"700"},
{key:"friendship",label:"Friendship",icon:"🤝",font:"'Fraunces',serif",weight:"600"},
{key:"funny",label:"Funny",icon:"😄",font:"'Caveat',cursive",weight:"700"},
{key:"wisdom",label:"Wisdom",icon:"🦉",font:"'Playfair Display',serif",weight:"700",italic:true},
{key:"coding",label:"Coding",icon:"💻",font:"'Space Mono',monospace",weight:"400"},
{key:"school",label:"School",icon:"📘",font:"'DM Serif Text',serif",weight:"400"},
{key:"african",label:"African",icon:"🌍",font:"'Fraunces',serif",weight:"600"}
];

const accents=["#FF7A1A","#E8590C","#2F80ED","#1B3A8A","#2A2D34","#4C5FD5"];

const quotes=[
{id:"motivation-1",text:"The only way to do great work is to love what you do.",author:"Steve Jobs",category:"motivation"},
{id:"motivation-2",text:"Don't watch the clock; do what it does. Keep going.",author:"Sam Levenson",category:"motivation"},
{id:"motivation-3",text:"It always seems impossible until it's done.",author:"Nelson Mandela",category:"motivation"},
{id:"motivation-4",text:"Believe you can and you're halfway there.",author:"Theodore Roosevelt",category:"motivation"},
{id:"motivation-5",text:"The future belongs to those who believe in the beauty of their dreams.",author:"Eleanor Roosevelt",category:"motivation"},
{id:"motivation-6",text:"Start where you are. Use what you have. Do what you can.",author:"Arthur Ashe",category:"motivation"},
{id:"motivation-7",text:"Success is the sum of small efforts repeated day in and day out.",author:"Robert Collier",category:"motivation"},

{id:"love-1",text:"Love is composed of a single soul inhabiting two bodies.",author:"Aristotle",category:"love"},
{id:"love-2",text:"Whatever our souls are made of, his and mine are the same.",author:"Emily Brontë",category:"love"},
{id:"love-3",text:"The best thing to hold onto in life is each other.",author:"Audrey Hepburn",category:"love"},
{id:"love-4",text:"Love does not consist of gazing at each other, but in looking outward together in the same direction.",author:"Antoine de Saint-Exupéry",category:"love"},
{id:"love-5",text:"To love and be loved is to feel the sun from both sides.",author:"David Viscott",category:"love"},
{id:"love-6",text:"Love is about how much you love each other every single day.",author:"Anonymous",category:"love"},
{id:"love-7",text:"In all the world, there is no heart for me like yours.",author:"Maya Angelou",category:"love"},

{id:"life-1",text:"Life is what happens when you're busy making other plans.",author:"John Lennon",category:"life"},
{id:"life-2",text:"In the end, it's not the years in your life that count. It's the life in your years.",author:"Abraham Lincoln",category:"life"},
{id:"life-3",text:"Life is 10% what happens to us and 90% how we react to it.",author:"Charles R. Swindoll",category:"life"},
{id:"life-4",text:"The purpose of our lives is to be happy.",author:"Dalai Lama",category:"life"},
{id:"life-5",text:"Turn your wounds into wisdom.",author:"Oprah Winfrey",category:"life"},
{id:"life-6",text:"Life is really simple, but we insist on making it complicated.",author:"Confucius",category:"life"},
{id:"life-7",text:"You only live once, but if you do it right, once is enough.",author:"Mae West",category:"life"},

{id:"success-1",text:"Success is not final, failure is not fatal: it is the courage to continue that counts.",author:"Winston Churchill",category:"success"},
{id:"success-2",text:"I find that the harder I work, the more luck I seem to have.",author:"Thomas Jefferson",category:"success"},
{id:"success-3",text:"Success usually comes to those who are too busy to be looking for it.",author:"Henry David Thoreau",category:"success"},
{id:"success-4",text:"The road to success and the road to failure are almost exactly the same.",author:"Colin R. Davis",category:"success"},
{id:"success-5",text:"Opportunities don't happen. You create them.",author:"Chris Grosser",category:"success"},
{id:"success-6",text:"Don't be afraid to give up the good to go for the great.",author:"John D. Rockefeller",category:"success"},
{id:"success-7",text:"The way to get started is to quit talking and begin doing.",author:"Walt Disney",category:"success"},

{id:"friendship-1",text:"A friend is someone who knows all about you and still loves you.",author:"Elbert Hubbard",category:"friendship"},
{id:"friendship-2",text:"Friendship is born at that moment when one person says, 'What! You too?'",author:"C.S. Lewis",category:"friendship"},
{id:"friendship-3",text:"A real friend is one who walks in when the rest of the world walks out.",author:"Walter Winchell",category:"friendship"},
{id:"friendship-4",text:"Friends are the family we choose for ourselves.",author:"Edna Buchanan",category:"friendship"},
{id:"friendship-5",text:"It is one of the blessings of old friends that you can afford to be stupid with them.",author:"Ralph Waldo Emerson",category:"friendship"},
{id:"friendship-6",text:"True friendship comes when the silence between two people is comfortable.",author:"David Tyson",category:"friendship"},
{id:"friendship-7",text:"A good friend knows all your stories. A best friend helped you write them.",author:"Anonymous",category:"friendship"},

{id:"funny-1",text:"I'm not lazy, I'm on energy-saving mode.",author:"Anonymous",category:"funny"},
{id:"funny-2",text:"I told my computer I needed a break, and now it won't stop sending me vacation ads.",author:"Anonymous",category:"funny"},
{id:"funny-3",text:"The trouble with jogging is that by the time you realize you're out of shape, you're too far from home to walk back.",author:"Franklin P. Jones",category:"funny"},
{id:"funny-4",text:"I used to think I was indecisive, but now I'm not so sure.",author:"Anonymous",category:"funny"},
{id:"funny-5",text:"My bed is a magical place where I suddenly remember everything I forgot to do.",author:"Anonymous",category:"funny"},
{id:"funny-6",text:"I'm on a seafood diet. I see food and I eat it.",author:"Anonymous",category:"funny"},
{id:"funny-7",text:"Behind every great person is a substantial amount of coffee.",author:"Anonymous",category:"funny"},

{id:"wisdom-1",text:"The only true wisdom is in knowing you know nothing.",author:"Socrates",category:"wisdom"},
{id:"wisdom-2",text:"Knowing yourself is the beginning of all wisdom.",author:"Aristotle",category:"wisdom"},
{id:"wisdom-3",text:"The fool doth think he is wise, but the wise man knows himself to be a fool.",author:"William Shakespeare",category:"wisdom"},
{id:"wisdom-4",text:"It is not that I'm so smart. But I stay with the questions much longer.",author:"Albert Einstein",category:"wisdom"},
{id:"wisdom-5",text:"He who knows others is wise; he who knows himself is enlightened.",author:"Lao Tzu",category:"wisdom"},
{id:"wisdom-6",text:"Patience is bitter, but its fruit is sweet.",author:"Jean-Jacques Rousseau",category:"wisdom"},
{id:"wisdom-7",text:"The journey of a thousand miles begins with a single step.",author:"Lao Tzu",category:"wisdom"},

{id:"coding-1",text:"Programs must be written for people to read, and only incidentally for machines to execute.",author:"Harold Abelson",category:"coding"},
{id:"coding-2",text:"Talk is cheap. Show me the code.",author:"Linus Torvalds",category:"coding"},
{id:"coding-3",text:"First, solve the problem. Then, write the code.",author:"John Johnson",category:"coding"},
{id:"coding-4",text:"Good programmers write code that humans can understand.",author:"Martin Fowler",category:"coding"},
{id:"coding-5",text:"Simplicity is the soul of efficiency.",author:"Austin Freeman",category:"coding"},
{id:"coding-6",text:"The best error message is the one that never shows up.",author:"Thomas Fuchs",category:"coding"},
{id:"coding-7",text:"Code is like humor. When you have to explain it, it's bad.",author:"Cory House",category:"coding"},

{id:"school-1",text:"Education is the most powerful weapon which you can use to change the world.",author:"Nelson Mandela",category:"school"},
{id:"school-2",text:"The beautiful thing about learning is that no one can take it away from you.",author:"B.B. King",category:"school"},
{id:"school-3",text:"An investment in knowledge pays the best interest.",author:"Benjamin Franklin",category:"school"},
{id:"school-4",text:"Education is not preparation for life; education is life itself.",author:"John Dewey",category:"school"},
{id:"school-5",text:"The expert in anything was once a beginner.",author:"Helen Hayes",category:"school"},
{id:"school-6",text:"Develop a passion for learning. If you do, you will never cease to grow.",author:"Anthony J. D'Angelo",category:"school"},
{id:"school-7",text:"Study while others are sleeping; work while others are loafing.",author:"William A. Ward",category:"school"},

{id:"african-1",text:"If you want to go fast, go alone. If you want to go far, go together.",author:"African proverb",category:"african"},
{id:"african-2",text:"However long the night, the dawn will break.",author:"African proverb",category:"african"},
{id:"african-3",text:"It takes a village to raise a child.",author:"African proverb",category:"african"},
{id:"african-4",text:"Wisdom is like a baobab tree; no one individual can embrace it.",author:"Akan proverb",category:"african"},
{id:"african-5",text:"Not to know is bad; not to wish to know is worse.",author:"African proverb",category:"african"},
{id:"african-6",text:"A single bracelet does not jingle.",author:"Congolese proverb",category:"african"},
{id:"african-7",text:"When the roots are deep, there is no reason to fear the wind.",author:"African proverb",category:"african"}
];

let customQuotes=JSON.parse(localStorage.getItem("bmd_custom")||"[]");
let allQuotes=quotes.concat(customQuotes);
let favorites=JSON.parse(localStorage.getItem("bmd_favorites")||"[]");
let history=JSON.parse(localStorage.getItem("bmd_history")||"[]");
let reactions=JSON.parse(localStorage.getItem("bmd_reactions")||"{}");
let activeCategory="all";
let currentQuote=null;
let autoTimer=null;

const el=id=>document.getElementById(id);
const card=el("card");
const quoteTextEl=el("quoteText");
const quoteAuthorEl=el("quoteAuthor");
const watermark=el("watermark");

function saveState(){
  localStorage.setItem("bmd_favorites",JSON.stringify(favorites));
  localStorage.setItem("bmd_history",JSON.stringify(history));
  localStorage.setItem("bmd_reactions",JSON.stringify(reactions));
  localStorage.setItem("bmd_custom",JSON.stringify(customQuotes));
  el("favCount").textContent=favorites.length;
  el("histCount").textContent=history.length;
  el("favCountDesktop").textContent=favorites.length;
  el("histCountDesktop").textContent=history.length;
}

function catInfo(key){return categories.find(c=>c.key===key)||categories[0];}
function pickAccent(){return accents[Math.floor(Math.random()*accents.length)];}
function pool(){return activeCategory==="all"?allQuotes:allQuotes.filter(q=>q.category===activeCategory);}

function renderQuote(q,skipHistory){
  currentQuote=q;
  const info=catInfo(q.category);
  card.style.background=pickAccent();
  card.classList.remove("flip");
  void card.offsetWidth;
  card.classList.add("flip");
  quoteTextEl.textContent=q.text;
  quoteTextEl.style.fontFamily=info.font;
  quoteTextEl.style.fontWeight=info.weight;
  quoteTextEl.style.fontStyle=info.italic?"italic":"normal";
  quoteAuthorEl.textContent=q.author;
  watermark.textContent="\u201D";
  const r=reactions[q.id]||{like:0,dislike:0};
  el("likeCount").textContent=r.like;
  el("dislikeCount").textContent=r.dislike;
  el("favBtn").textContent=favorites.includes(q.id)?"♥":"♡";
  el("favBtn").classList.toggle("active",favorites.includes(q.id));
  if(!skipHistory){
    history.unshift({id:q.id,text:q.text,author:q.author,category:q.category,time:new Date().toISOString()});
    history=history.slice(0,50);
    saveState();
  }
}

function newQuote(){
  const p=pool();
  if(p.length===0)return;
  let q=p[Math.floor(Math.random()*p.length)];
  if(p.length>1&&currentQuote){
    while(q.id===currentQuote.id){q=p[Math.floor(Math.random()*p.length)];}
  }
  renderQuote(q);
}

function buildAddCategorySelect(){
  const sel=el("addCategory");
  categories.forEach(c=>{
    const opt=document.createElement("option");
    opt.value=c.key;
    opt.textContent=c.label;
    sel.appendChild(opt);
  });
}

function showToast(msg){
  const t=el("toast");
  t.textContent=msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer=setTimeout(()=>t.classList.remove("show"),2200);
}

el("themeToggle").addEventListener("click",()=>{
  const isLight=document.body.getAttribute("data-theme")==="light";
  document.body.setAttribute("data-theme",isLight?"dark":"light");
  localStorage.setItem("bmd_theme",isLight?"dark":"light");
});
const savedTheme=localStorage.getItem("bmd_theme");
if(savedTheme==="light")document.body.setAttribute("data-theme","light");

const hamburger=el("hamburger");
const navDrawer=el("navDrawer");
const scrim=el("scrim");
function openDrawer(){navDrawer.classList.add("show");scrim.classList.add("show");hamburger.classList.add("open");}
function closeDrawer(){navDrawer.classList.remove("show");scrim.classList.remove("show");hamburger.classList.remove("open");}
hamburger.addEventListener("click",()=>{navDrawer.classList.contains("show")?closeDrawer():openDrawer();});
el("drawerClose").addEventListener("click",closeDrawer);
scrim.addEventListener("click",closeDrawer);

function handleNavAction(action){
  if(action==="home"){window.scrollTo({top:0,behavior:"smooth"});}
  if(action==="favorites"){renderFavorites();openOverlay("favOverlay");}
  if(action==="history"){renderHistory();openOverlay("historyOverlay");}
  if(action==="about"){openOverlay("aboutOverlay");}
}
document.querySelectorAll("#navDrawer li").forEach(li=>{
  li.addEventListener("click",()=>{
    closeDrawer();
    handleNavAction(li.dataset.action);
  });
});
document.querySelectorAll("#desktopNav a").forEach(a=>{
  a.addEventListener("click",()=>handleNavAction(a.dataset.action));
});

el("newQuoteBtn").addEventListener("click",newQuote);

el("copyBtn").addEventListener("click",()=>{
  if(!currentQuote)return;
  const text='"'+currentQuote.text+'" — '+currentQuote.author;
  navigator.clipboard.writeText(text).then(()=>showToast("Copied to clipboard")).catch(()=>showToast("Could not copy"));
});

el("shareBtn").addEventListener("click",()=>{
  if(!currentQuote)return;
  const text='"'+currentQuote.text+'" — '+currentQuote.author;
  if(navigator.share){
    navigator.share({text:text,title:"BM.dev Studio"}).catch(()=>{});
  }else{
    navigator.clipboard.writeText(text).then(()=>showToast("Copied for sharing"));
  }
});

el("downloadBtn").addEventListener("click",()=>{
  if(!currentQuote)return;
  const canvas=el("downloadCanvas");
  const ctx=canvas.getContext("2d");
  const bg=card.style.background||accents[0];
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="rgba(255,255,255,0.9)";
  ctx.textAlign="left";
  ctx.font="700 54px 'Space Grotesk',Arial";
  ctx.fillText("BM.dev Studio",70,110);
  ctx.fillStyle="#F8F5EC";
  ctx.font="46px Georgia";
  const words=currentQuote.text.split(" ");
  let line="";
  let y=380;
  const maxWidth=940;
  const lines=[];
  words.forEach(w=>{
    const test=line+w+" ";
    if(ctx.measureText(test).width>maxWidth){lines.push(line);line=w+" ";}else{line=test;}
  });
  lines.push(line);
  lines.forEach(l=>{ctx.fillText(l.trim(),70,y);y+=62;});
  ctx.font="italic 32px Georgia";
  ctx.fillStyle="rgba(248,245,236,0.85)";
  ctx.fillText("— "+currentQuote.author,70,y+40);
  const link=document.createElement("a");
  link.download="bmd-quote.png";
  link.href=canvas.toDataURL("image/png");
  link.click();
  showToast("Image saved");
});

el("likeBtn").addEventListener("click",()=>{
  if(!currentQuote)return;
  reactions[currentQuote.id]=reactions[currentQuote.id]||{like:0,dislike:0};
  reactions[currentQuote.id].like++;
  el("likeCount").textContent=reactions[currentQuote.id].like;
  saveState();
});
el("dislikeBtn").addEventListener("click",()=>{
  if(!currentQuote)return;
  reactions[currentQuote.id]=reactions[currentQuote.id]||{like:0,dislike:0};
  reactions[currentQuote.id].dislike++;
  el("dislikeCount").textContent=reactions[currentQuote.id].dislike;
  saveState();
});

el("favBtn").addEventListener("click",()=>{
  if(!currentQuote)return;
  const idx=favorites.indexOf(currentQuote.id);
  if(idx===-1){favorites.push(currentQuote.id);showToast("Added to favorites");}
  else{favorites.splice(idx,1);showToast("Removed from favorites");}
  el("favBtn").textContent=favorites.includes(currentQuote.id)?"♥":"♡";
  el("favBtn").classList.toggle("active",favorites.includes(currentQuote.id));
  saveState();
});

function openOverlay(id){el(id).classList.add("show");}
function closeOverlay(id){el(id).classList.remove("show");}
document.querySelectorAll("[data-close]").forEach(btn=>{btn.addEventListener("click",()=>closeOverlay(btn.dataset.close));});
document.querySelectorAll(".overlay").forEach(ov=>{ov.addEventListener("click",e=>{if(e.target===ov)ov.classList.remove("show");});});

function renderFavorites(){
  const list=el("favList");
  list.innerHTML="";
  if(favorites.length===0){
    list.innerHTML='<div class="emptyState">No favorites yet. Tap the heart on a quote to save it.</div>';
    return;
  }
  favorites.forEach(fid=>{
    const q=allQuotes.find(x=>x.id===fid);
    if(!q)return;
    const item=document.createElement("div");
    item.className="listItem";
    item.innerHTML='<div class="body"><p>"'+q.text+'"</p><small>— '+q.author+'</small></div><button class="remove">Remove</button>';
    item.querySelector(".body").addEventListener("click",()=>{renderQuote(q,true);closeOverlay("favOverlay");});
    item.querySelector(".remove").addEventListener("click",()=>{
      favorites=favorites.filter(f=>f!==fid);
      saveState();
      renderFavorites();
      if(currentQuote&&currentQuote.id===fid){el("favBtn").textContent="♡";el("favBtn").classList.remove("active");}
    });
    list.appendChild(item);
  });
}

function renderHistory(){
  const list=el("historyList");
  list.innerHTML="";
  if(history.length===0){
    list.innerHTML='<div class="emptyState">Your recent quotes will show up here.</div>';
    return;
  }
  history.forEach(h=>{
    const item=document.createElement("div");
    item.className="listItem";
    const t=new Date(h.time);
    item.innerHTML='<div class="body"><p>"'+h.text+'"</p><small>— '+h.author+' · '+t.toLocaleTimeString()+'</small></div>';
    item.querySelector(".body").addEventListener("click",()=>{
      const q=allQuotes.find(x=>x.id===h.id)||h;
      renderQuote(q,true);
      closeOverlay("historyOverlay");
    });
    list.appendChild(item);
  });
}

el("openAdd").addEventListener("click",()=>openOverlay("addOverlay"));

el("addSubmit").addEventListener("click",()=>{
  const text=el("addText").value.trim();
  const author=el("addAuthor").value.trim()||"Anonymous";
  const category=el("addCategory").value;
  if(!text){showToast("Write a quote first");return;}
  const q={id:"custom-"+Date.now(),text:text,author:author,category:category};
  customQuotes.push(q);
  allQuotes=quotes.concat(customQuotes);
  saveState();
  el("addText").value="";
  el("addAuthor").value="";
  closeOverlay("addOverlay");
  showToast("Quote added");
  renderQuote(q);
});

el("searchInput").addEventListener("input",e=>{
  const val=e.target.value.trim().toLowerCase();
  const results=el("searchResults");
  if(!val){results.classList.remove("show");return;}
  const matches=allQuotes.filter(q=>q.text.toLowerCase().includes(val)||q.author.toLowerCase().includes(val)).slice(0,8);
  results.innerHTML="";
  if(matches.length===0){
    results.innerHTML='<div class="none">No matches</div>';
  }else{
    matches.forEach(q=>{
      const row=document.createElement("div");
      row.textContent='"'+q.text.slice(0,60)+(q.text.length>60?"…":"")+'" — '+q.author;
      row.addEventListener("click",()=>{renderQuote(q);results.classList.remove("show");e.target.value="";});
      results.appendChild(row);
    });
  }
  results.classList.add("show");
});
document.addEventListener("click",e=>{if(!e.target.closest(".searchRow"))el("searchResults").classList.remove("show");});

el("moodSelect").addEventListener("change",e=>{
  const moodMap={happy:"funny",sad:"life",motivated:"success",romantic:"love",tired:"motivation"};
  const cat=moodMap[e.target.value];
  if(!cat)return;
  activeCategory=cat;
  newQuote();
});

el("autoSwitch").addEventListener("click",()=>{
  const sw=el("autoSwitch");
  const on=sw.classList.toggle("on");
  if(on){
    const seconds=parseInt(el("autoInterval").value)||8;
    autoTimer=setInterval(newQuote,seconds*1000);
  }else{clearInterval(autoTimer);}
});
el("autoInterval").addEventListener("change",()=>{
  if(el("autoSwitch").classList.contains("on")){
    clearInterval(autoTimer);
    const seconds=parseInt(el("autoInterval").value)||8;
    autoTimer=setInterval(newQuote,seconds*1000);
  }
});

function quoteOfDay(){
  const today=new Date();
  const dateStr=today.getFullYear()+"-"+today.getMonth()+"-"+today.getDate();
  let hash=0;
  for(let i=0;i<dateStr.length;i++){hash=(hash*31+dateStr.charCodeAt(i))>>>0;}
  return quotes[hash%quotes.length];
}
const qod=quoteOfDay();
el("qodPreview").textContent='"'+qod.text.slice(0,46)+(qod.text.length>46?"…":"")+'"';
el("showQod").addEventListener("click",()=>renderQuote(qod));

buildAddCategorySelect();
saveState();
newQuote();
