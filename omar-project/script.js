function openR(i){
  var d=document.getElementById('d'+i);
  t.textContent=d.dataset.t;
  c.replaceChildren(d.content.cloneNode(true));
  v.showModal();
  v.scrollTop=0
}
