const navLinks=document.querySelector(".nav-links");
const navItems=[...navLinks.querySelectorAll("a")];
const highlight=document.querySelector(".nav-highlight");
const menuButton=document.querySelector(".menu-button");
const sections=navItems.map(link=>document.querySelector(link.getAttribute("href")));

function moveHighlight(link){
  if(window.innerWidth<=900)return;
  highlight.style.width=`${link.offsetWidth}px`;
  highlight.style.transform=`translateX(${link.offsetLeft}px)`;
}
function setActive(link){
  navItems.forEach(item=>item.classList.toggle("active",item===link));
  moveHighlight(link);
}
navItems.forEach(link=>link.addEventListener("click",()=>{
  setActive(link);
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
}));
moveHighlight(navItems[0]);
window.addEventListener("resize",()=>moveHighlight(document.querySelector(".nav-links a.active")));
menuButton.addEventListener("click",()=>{
  const open=navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
});

const sectionObserver=new IntersectionObserver(entries=>{
  const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(!visible)return;
  const link=navItems.find(item=>item.getAttribute("href")===`#${visible.target.id}`);
  if(link)setActive(link);
},{rootMargin:"-30% 0px -55%",threshold:[.01,.2,.5]});
sections.forEach(section=>section&&sectionObserver.observe(section));

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}
  });
},{threshold:.14});
document.querySelectorAll(".reveal").forEach(element=>revealObserver.observe(element));

const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer=window.matchMedia("(pointer: coarse)").matches;
document.querySelectorAll(".glass").forEach(card=>{
  card.addEventListener("pointermove",event=>{
    const rect=card.getBoundingClientRect();
    card.style.setProperty("--mx",`${event.clientX-rect.left}px`);
    card.style.setProperty("--my",`${event.clientY-rect.top}px`);
  });
  card.addEventListener("pointerleave",()=>{
    card.style.setProperty("--mx","50%");
    card.style.setProperty("--my","0%");
  });
});
if(!reduceMotion&&!coarsePointer){
  document.querySelectorAll(".project-card").forEach(card=>{
    card.addEventListener("pointermove",event=>{
      const rect=card.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      card.style.transform=`rotateX(${y*-7}deg) rotateY(${x*7}deg)`;
    });
    card.addEventListener("pointerleave",()=>{card.style.transform="rotateX(0deg) rotateY(0deg)";});
  });
}
