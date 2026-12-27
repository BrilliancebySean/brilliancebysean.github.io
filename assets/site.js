(function(){
  var sheet=document.querySelector('[data-tracker]');
  if(sheet){
    var cur={php:['₱',[10,20,50,100]],usd:['$',[1,2,5,10]],eur:['€',[1,2,5,10]],gbp:['£',[1,2,5,10]]};
    var grid=sheet.querySelector('.weeks'),range=sheet.querySelector('[type=range]'),amts=sheet.querySelector('[data-amounts]');
    var q=function(n){return document.querySelector('[data-'+n+']')},code='php',step=10,cells=[];
    for(var i=1;i<=52;i++){var c=document.createElement('i');c.textContent=i;c.dataset.w=i;grid.appendChild(c);cells.push(c)}
    var fmt=function(n){return cur[code][0]+n.toLocaleString('en-US')};
    var draw=function(){
      var w=+range.value;
      cells.forEach(function(c,i){c.className=i+1<w?'on':i+1===w?'now':'';c.title='Week '+(i+1)+': save '+fmt(step*(i+1))});
      q('week').textContent=w===1?'Saved after 1 week':'Saved after '+w+' weeks';
      q('sofar').textContent=fmt(step*w*(w+1)/2);
      q('total').textContent=fmt(step*1378);
      range.setAttribute('aria-valuetext','Week '+w+', '+fmt(step*w*(w+1)/2)+' saved');
      if(q('h-start')){q('h-start').textContent=fmt(step);q('h-step').textContent=fmt(step);q('h-end').textContent=fmt(step*1378)}
    };
    var amounts=function(){
      step=cur[code][1][0];
      amts.innerHTML=cur[code][1].map(function(a,i){return '<label><input type="radio" name="amt" value="'+a+'"'+(i?'':' checked')+'><span>'+cur[code][0]+a+'</span></label>'}).join('');
      document.querySelectorAll('[data-for]').forEach(function(e){e.hidden=(e.dataset.for==='php')!==(code==='php')});
    };
    sheet.addEventListener('change',function(e){
      if(e.target.name==='cur'){code=e.target.value;amounts()}
      if(e.target.name==='amt')step=+e.target.value;
      draw();
    });
    range.addEventListener('input',draw);
    grid.addEventListener('click',function(e){if(e.target.dataset.w){range.value=e.target.dataset.w;draw()}});
    draw();
  }
  var find=document.querySelector('[data-find]');
  if(find){
    var groups=[].slice.call(document.querySelectorAll('.group')),none=document.querySelector('.empty'),links=[].slice.call(document.querySelectorAll('.jump a'));
    find.addEventListener('input',function(){
      var words=find.value.toLowerCase().split(/\s+/).filter(Boolean),any=0;
      groups.forEach(function(g){
        var n=0;
        g.querySelectorAll('.good').forEach(function(p){
          var t=(p.textContent+' '+p.dataset.k).toLowerCase(),ok=words.every(function(w){return t.indexOf(w)>-1});
          p.hidden=!ok;if(ok)n++;
        });
        g.hidden=!n;any+=n;
      });
      none.hidden=any>0;
    });
    var mark=function(){
      var line=innerHeight*.35,on=groups[0];
      groups.forEach(function(g){if(!g.hidden&&g.getBoundingClientRect().top<line)on=g});
      if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)on=groups.filter(function(g){return !g.hidden}).pop()||on;
      links.forEach(function(a){if(a.hash==='#'+on.id){if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');a.parentNode.scrollLeft=a.offsetLeft-a.parentNode.offsetLeft-20}}else a.removeAttribute('aria-current')});
    };
    addEventListener('scroll',mark,{passive:true});mark();
  }
})();
