(function(root,factory){const api=factory(typeof module==='object'?require('./core.js'):root.MeraCore,typeof module==='object'?require('./market-data.js'):root.MeraMarketData);if(typeof module==='object'&&module.exports)module.exports=api;else root.MeraMarket=api;})(typeof globalThis!=='undefined'?globalThis:this,function(C,data){
'use strict';
function quote(p,id){const item=data.items.find(v=>v.id===id);if(!item)return null;const saved=p.marketPrices?.[id];return {...item,...(saved?{price:C.num(saved.price,0,1e8),observedAt:saved.observedAt,stock:saved.stock||item.stock}:{}),normalizedPrice:saved?C.num(saved.price,0,1e8)/item.amount:item.normalizedPrice};}
function seed(p){p.marketPrices={};for(const item of data.items)p.marketPrices[item.id]={price:item.price,observedAt:item.observedAt,stock:item.stock};return p;}
function apply(p){
 for(const key of ['primer','plaster','putty','screed','waterproof','tape','adhesive','grout','paint','underlay','skirting','floorTile']){const q=quote(p,key);if(!q?.unitChecked)continue;const pack=key==='floorTile'?1.44:q.amount;p.rates['material:'+key]=q.normalizedPrice;p.products[key]={...(p.products[key]||{}),name:q.name,pack,waste:C.materials[key].waste,priceDate:q.observedAt.slice(0,10),source:q.supplier+' · '+q.url};}
 const tile=quote(p,'floorTile');if(tile?.unitChecked){p.rates['material:wallTile']=tile.normalizedPrice;p.products.wallTile={...p.products.floorTile,name:tile.name+' / стены'};}
 for(const q of data.labor)if(C.works[q.id])p.rates['work:'+q.id]=q.price;
 // Assembly of an electrical point is only box + mechanism, not the cable route.
 p.rates['work:electric']=data.labor.find(v=>v.id==='socket').price;
 p.priceProfile={name:'Алтай · открытые цены и отдельные расчётные допущения',source:'Строймир (товары), региональный прайс ПОД КЛЮЧ (часть работ); непокрытые позиции являются допущениями',date:data.observedAt.slice(0,10),verified:false};
 return p;
}
function info(p,row){if(row.id.startsWith('guide-'))return row.basis||'Расчётная позиция';if(row.type==='material'){const key=row.key==='wallTile'?'floorTile':row.key,q=quote(p,key);if(q?.unitChecked&&Math.abs(row.price-q.normalizedPrice)<.001)return`${q.supplier}; ${q.observedAt.slice(0,10)}; ${q.url}; ${q.stock}`;const product=p.products?.[row.key];if(q)return 'Ставка изменена пользователем; прежняя цена каталога её не подтверждает.';if(product?.source)return 'Пользовательский источник: '+product.source;}const l=data.labor.find(v=>v.id===row.key);if(row.type==='work'&&l&&Math.abs(row.price-l.price)<.001)return`${l.supplier}; ${l.observedAt}; ${l.url}. ${l.note}`;return'Расчётное допущение. Требуется предложение на конкретный состав.';}
function coverage(p,e){let published=0,allowance=0;const rows=[...e.labor,...e.materials];for(const r of rows){const text=info(p,r);if(text.includes('https://'))published+=r.total;else allowance+=r.total;}return{published:C.money(published),allowance:C.money(allowance),rows:rows.length};}
function ageDays(date,now=new Date()){const n=Date.parse(date);return Number.isFinite(n)?Math.max(0,Math.floor((now-n)/86400000)):Infinity;}
return{data,quote,seed,apply,info,coverage,ageDays};
});
