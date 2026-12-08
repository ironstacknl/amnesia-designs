/* Shared content and small helpers for the five Amnesia designs */
(function(){
  // ---- menu (from the current "Tafelkaart"), prices in euros ----
  window.MENU = {
    soft: {title:'Soft drinks & juices', groups:[
      {h:'Soft drinks', items:[['Chaudfontaine Still',3],['Chaudfontaine Sparkling',3],['Sprite Lemon Lime',3],['Coca-Cola Original',3],['Coca-Cola Zero',3],['Fanta Orange',3],['Fuze Tea Mango & Chamomile',3],['Fuze Tea Peach & Hibiscus',3],['Fuze Tea Green Tea Lemon',3],['Red Bull',4]]},
      {h:'Vitamin water', items:[['Blackberry & Blueberry',4],['Mango & Guava',4]]},
      {h:'Looza juices', items:[['Apple',3.5],['Pineapple',3.5],['Banana',3.5],['Mango',3.5],['Peach',3.5],['Strawberry',3.5]]}
    ]},
    coffee: {title:'Coffee and tea', groups:[
      {h:'', items:[['Espresso',2],['Double Espresso',3.5],['Americano',2.5],['Cappuccino',3.5],['Latte Macchiato',3.5],['Caffè Latte',2.5],['Flat White',3.5],['Matcha Latte',5.5],['Ube Latte',5.5],['Caramel Latte',4],['Iced Coffee',4],['Iced Latte',4],['Hot Chocolate',3.5],['Add whipped cream',0.5,'add'],['Tea',3],['Mint / Ginger Tea',4]]}
    ]},
    lemon: {title:'Homemade lemonades and iced teas', groups:[
      {h:'', items:[['Lavender',4.2],['Passion Fruit',4.2],['Green Apple',4.2],['Lemon Cherry Green Tea',4.2],['Moroccan Mint Tea',4.2]]}
    ]},
    shakes: {title:'Milkshakes', price:5.5, flavours:['Vanilla','Chocolate','Strawberry','Banana','Oreo','Coffee'], add:0.5},
    snacks: {title:'Snacks & food', groups:[
      {h:'', items:[['Cheese Toasted Sandwich',3],['Ham & Cheese Toasted Sandwich',3.5],['Spicy Meat & Cheese Toasted Sandwich',3.5],['Candy Bars',2],['Crisps',2],['Candy',2]]}
    ]}
  };
  window.fmt = function(n){ return '€' + n.toFixed(2); };

  // ---- XXX glyph: three stacked crosses, as on the front of the bar ----
  window.XXX = function(cls){
    var g = '';
    [0,50,100].forEach(function(o){
      g += '<g class="x"><line x1="7" y1="'+(7+o)+'" x2="53" y2="'+(53+o)+'"/><line x1="53" y1="'+(7+o)+'" x2="7" y2="'+(53+o)+'"/></g>';
    });
    return '<svg class="xxx '+(cls||'')+'" viewBox="0 0 60 164" role="img" aria-label="Three stacked crosses, the Amsterdam XXX">'+g+'</svg>';
  };

  // ---- logo tag (three crosses in a bar) and wordmark ----
  window.TAG = function(){
    return '<svg class="tag" viewBox="0 0 60 20" aria-hidden="true"><rect width="60" height="20" rx="1.5" fill="currentColor"/>'
      + '<g stroke="var(--bg)" stroke-width="2.2"><path d="M8 5l7 10M15 5L8 15M26.5 5l7 10M33.5 5l-7 10M45 5l7 10M52 5l-7 10"/></g></svg>';
  };
  window.WORDMARK = function(){ return '<img class="wm" src="assets/logo-wordmark.png" width="1350" height="148" alt="Amnesia XXX">'; };

  // ---- neon sign: the exact artwork from the Frijo mock-up (assets/logo-sign.webp) ----
  window.BADGE = function(cls){
    return '<img class="sign '+(cls||'')+'" src="assets/logo-sign.webp" width="692" height="692" alt="Amnesia XXX, Coffeeshop Amsterdam">';
  };

  // ---- wallpaper swirl mask ----
  (function(){
    var petal = function(cx,cy){
      var o = '';
      for (var r=0;r<4;r++){
        o += '<g transform="rotate('+(r*90)+' '+cx+' '+cy+')" fill="none" stroke="#000">'
          + '<ellipse cx="'+cx+'" cy="'+(cy-38)+'" rx="21" ry="38" stroke-width="3"/>'
          + '<ellipse cx="'+cx+'" cy="'+(cy-38)+'" rx="13" ry="29" stroke-width="2"/>'
          + '<ellipse cx="'+cx+'" cy="'+(cy-38)+'" rx="6" ry="19" stroke-width="2"/></g>';
      }
      return o + '<path d="M'+cx+' '+(cy-9)+' q7 9 0 18 q-7 -9 0 -18z" fill="#000"/>';
    };
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="210" height="210" viewBox="0 0 210 210">'
      + petal(105,105)+petal(0,0)+petal(210,0)+petal(0,210)+petal(210,210)+'</svg>';
    document.documentElement.style.setProperty('--swirl','url("data:image/svg+xml,'+encodeURIComponent(s)+'")');
  })();

  // ---- back-to-overview pill, hidden with ?clean (used for screenshots) ----
  var clean = new URLSearchParams(location.search).has('clean');
  if (clean){
    var st = document.createElement('style');
    st.textContent = 'html{scroll-behavior:auto!important}*{animation:none!important;transition:none!important}';
    document.head.appendChild(st);
  } else if (!/index\.html$|\/$/.test(location.pathname)) {
    document.addEventListener('DOMContentLoaded', function(){
      var a = document.createElement('a');
      a.className = 'alld'; a.href = 'index.html'; a.textContent = 'All 5 designs';
      document.body.appendChild(a);
    });
  }

  // small helper: build a list of rows
  window.rowsHTML = function(items, tpl){
    return items.map(function(it){ return tpl(it[0], it[1], it[2]); }).join('');
  };
})();
