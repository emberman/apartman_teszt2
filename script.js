document.getElementById('menuToggle').addEventListener('click', function(){
  document.getElementById('navLinks').classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(function(a){
  a.addEventListener('click', function(){
    document.getElementById('navLinks').classList.remove('open');
  });
});

document.querySelectorAll('.faq-q').forEach(function(btn){
  btn.addEventListener('click', function(){
    var item = btn.parentElement;
    var wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(i){ i.classList.remove('open'); });
    if(!wasOpen){ item.classList.add('open'); }
  });
});

function scrollToBooking(){
  document.getElementById('foglalas').scrollIntoView({behavior:'smooth'});
}

var revealEls = document.querySelectorAll('.reveal');
var observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.15});
revealEls.forEach(function(el){ observer.observe(el); });
