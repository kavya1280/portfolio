// starburst
(function(){
  var cx=556,cy=343,pts=[],n=9;
  for(var i=0;i<n*2;i++){var r=i%2?15:28,a=Math.PI*i/n-Math.PI/2;pts.push((cx+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1))}
  document.getElementById("burst").setAttribute("points",pts.join(" "));
})();
// year: 20 big + 22 / until / 24 counting up
(function(){
  var y1=document.getElementById("y1"),y2=document.getElementById("y2"),t0=null;
  function step(t){
    if(!t0)t0=t+1500;
    var p=Math.min(Math.max((t-t0)/1200,0),1);
    y1.textContent=String(Math.round(10+12*p)).padStart(2,"0");
    y2.textContent=String(Math.round(10+14*p)).padStart(2,"0");
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();
// parallax: grid + balloon cluster follow the pointer
(function(){
  var st=document.getElementById("stage"),cl=document.getElementById("cluster");
  st.addEventListener("pointermove",function(e){
    var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    document.body.style.setProperty("--gx",(x*-18)+"px");
    document.body.style.setProperty("--gy",(y*-18)+"px");
    cl.style.transform="translate("+(x*10)+"px,"+(y*8)+"px)";
  });
})();
// menu
(function(){
  var b=document.getElementById("burger"),m=document.getElementById("menu");
  b.addEventListener("click",function(){
    var on=b.classList.toggle("on");m.classList.toggle("on",on);b.setAttribute("aria-expanded",on);
  });
})();

// video-game decoration on the side areas (pixel sprites drawn from text maps)
(function(){
  var NS="http://www.w3.org/2000/svg",svg=document.querySelector("svg.art"),root=document.createElementNS(NS,"g");
  svg.appendChild(root);
  var C={"#":"var(--ink)",o:"#6ea3e0",w:"#fff"};
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);(p||root).appendChild(e);return e}
  function spr(rows,x,y,s,cls,d,rot){
    var w=Math.max.apply(null,rows.map(function(r){return r.length})),h=rows.length*s;
    var o=el("g",rot?{transform:"rotate("+rot+" "+(x+w*s/2)+" "+(y+h/2)+")"}:{});
    var g=el("g",{"class":"g "+(cls||""),style:"--d:"+(d||0)+"s"},o);
    rows.forEach(function(r,j){for(var i=0;i<r.length;i++){var c=r[i];if(c!==".")el("rect",{x:x+i*s,y:y+j*s,width:s+.4,height:s+.4,fill:C[c]},g)}});
    return g;
  }
  function txt(t,x,y,s,cls,id){var e=el("text",{x:x,y:y,"font-size":s,"class":"gt "+(cls||"")});e.textContent=t;if(id)e.id=id;return e}
  var heart=[".##.##.","#######","#######",".#####.","..###..","...#..."];
  var robot=["...####...","..######..",".##o##o##.",".########.","..#.##.#..",".#......#."];
  var coin=["..##..",".#oo#.","#o##o#","#o##o#",".#oo#.","..##.."];
  var star=["..#..","..#..","#####",".###.",".#.#."];
  var pad=["..#########..",".###########.","##w#####o####","#www###o#o###","##w#####o####",".###########.",".##.......##.",".#.........#."];
  var crown=["#...#...#","##.###.##","#########","#########","#########","#o#o#o#o#"];
  var cloud=["....oooo....","..oooooooo..",".oooooooooo.","oooooooooooo",".oooooooooo."];
  var cur=["#.......","##......","#w#.....","#ww#....","#www#...","#wwww#..","#wwwww#.","#wwwwww#","#wwww###","#ww#w#..","#w#.#w#.","##..#w#.","#....##."];
  // left side
  txt("1UP",-175,34,9);txt("004200",-175,50,11,"","sc");
  for(var i=0;i<3;i++)spr(heart,-175+i*26,62,3,"pulse",i*.3);
  spr(robot,-170,128,5,"walk");
  [-172,-120,-68].forEach(function(x,i){spr(coin,x,i==1?248:222,4,"coin",i*.4)});
  spr(pad,-150,300,6,"",0,-10);
  spr(star,-40,100,3,"tw",.2);spr(star,-165,400,3,"tw",.7);spr(star,-55,385,4,"tw",1.1);
  spr(cloud,-120,430,4,"",.5);
  txt("HP",-175,470,8);
  for(i=0;i<10;i++)el("rect",{x:-155+i*13,y:462,width:10,height:9,"class":"seg",style:"--d:"+(i*.25)+"s"});
  // right side
  txt("HI-SCORE",770,34,9);txt("999999",770,50,11);
  spr(crown,785,72,5,"",0);
  spr(cloud,850,115,4,"",.8);
  spr(heart,845,160,5,"pulse");
  [770,822,874].forEach(function(x,i){spr(coin,x,i==1?318:292,4,"coin",i*.4)});
  spr(robot,775,365,4,"walk",.6);
  spr(cur,870,365,4,"",.8);
  spr(star,880,60,3,"tw");spr(star,775,125,3,"tw",.9);spr(star,895,255,4,"tw",.4);
  txt("PRESS START",770,452,10,"blink");txt("STAGE 2024",770,466,7);
  // brick platforms at the bottom corners
  [[-232,0],[742,0]].forEach(function(b){
    for(var r=0;r<2;r++)for(var k=0;k<10;k++)el("rect",{x:b[0]+k*26+(r?13:0),y:497+r*12,width:24,height:11,fill:"var(--ink)"});
  });
  var sc=document.getElementById("sc"),n=4200;
  setInterval(function(){n=(n+10)%1000000;sc.textContent=String(n).padStart(6,"0")},120);
})();