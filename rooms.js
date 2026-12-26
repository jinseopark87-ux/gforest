function roomCard(box,r){
  const c=document.createElement('article');
  c.innerHTML='<div class="photo">객실 사진을 넣어 주세요</div><h3></h3><p></p><p class="note"></p><a href="reservation.html">예약 현황 →</a>';
  c.querySelector('h3').textContent=r.name;
  c.querySelectorAll('p')[0].textContent=r.size+' · 최대 '+r.people+'인';
  c.querySelectorAll('p')[1].textContent=r.facilities;
  const img=new Image();
  img.alt=r.name;
  img.onload=()=>c.querySelector('.photo').replaceChildren(img);
  img.src=r.photo;
  document.getElementById(box).append(c);
}
