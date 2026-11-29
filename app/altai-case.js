(function(root,factory){const api=factory(typeof module==='object'?require('./core.js'):root.MeraCore);if(typeof module==='object'&&module.exports)module.exports=api;else root.MeraAltai=api;})(typeof globalThis!=='undefined'?globalThis:this,function(C){
'use strict';
const facts={name:'Новостройка на Алтае',region:'Республика Алтай',city:'Майма / Горно-Алтайск',budget:2000000,finish:'Чистовая',purpose:'Посуточная аренда',sourceTotal:54.2,sourceRoomSum:54.8,balconySource:3.7,height:2.65,heightConfirmed:false,planImage:'assets/cases/altai-dimensions.png',notes:[
 'Объект, бюджет 2 000 000 ₽, чистовая отделка и посуточная аренда заданы пользователем. Бюджет принят общим, с комплектацией, доставкой и резервом.',
 'В экспликации 54,2 м², сумма подписей внутренних зон 54,8 м². Размеры санузла 1625 × 2125 мм дают 3,453 м² при подписи 4,0 м².',
 'Размерные цепочки кухни-гостиной и лоджии также требуют сверки. Контуры восстановлены по читаемым размерам и схематическому взаимному положению, не по обмерам.',
 'Высота 2,65 м, высоты проёмов, точные привязки и размещение мебели являются допущениями. Размеры в кейсе не отмечены подтверждёнными.',
 'Лоджия показана в модели, но исключена из сметы ремонта. Доступ к указанному на плане люку необходимо сохранить.',
 'Чистовая отделка сохранена. Комплектность сантехники, электрики, кухни и мебели пока не подтверждена: отметьте имеющееся после осмотра.',
 'Четыре гостя приняты как редактируемый сценарий, не подтверждённая вместимость. Запуск аренды требует проверки фактического состояния и комплектации.'
]};
function project(){const p=C.demo();p.id='altai-rental-case';p.caseId='altai-rental';p.name='Алтай · квартира для посуточной аренды';p.region=facts.region;p.city=facts.city;p.finishState='finished';p.priceProfile={name:'Планировочные ориентиры / местные предложения не внесены',source:'',date:'',verified:false};p.budget=facts.budget;p.reservePercent=10;p.logistics=25000;p.wasteRemoval=5000;p.customRows=[];p.rooms=[];p.snapshots=[];p.roomPlans={};p.plan=null;
 const definitions=[
 ['bedroom','Спальня',0,2.325,3.14,4.2,13.2,'dry'],
 ['second','Вторая комната',3.34,1.71,3.14,3.215,10.1,'dry'],
 ['living','Кухня-гостиная',6.68,0,3.14,6.4,19.7,'dry'],
 ['bath','Санузел',0,0,1.625,2.125,4,'wet'],
 ['entry','Прихожая',1.825,0,1.44,2.125,3.1,'dry'],
 ['hall','Коридор',3.465,0,3.14,1.51,4.7,'dry'],
 ['balcony','Лоджия',3.34,5.125,2.84,1.39,3.7,'dry']
 ];
 for(const [id,name,x,y,w,d,sourceArea,kind]of definitions){const r=C.defaultRoom(name,x,y,w,d);Object.assign(r,{id:'altai-'+id,sourceArea,kind,height:facts.height,confirmed:false,floor:'existing',wall:'existing',ceiling:'existing',plasterMm:0,screedMm:0,waterproofHeight:0,electrical:0,plumbing:0,demolition:false,estimateIncluded:id!=='balcony'});p.rooms.push(r);}
 const by=id=>p.rooms.find(r=>r.id==='altai-'+id),door=(r,edge,offset,width)=>r.openings.push({id:C.uid(),type:'door',edge,offset,width,height:2.05,sill:0,purchase:false}),window=(r,edge,offset,width)=>r.openings.push({id:C.uid(),type:'window',edge,offset,width,height:1.4,sill:.85,purchase:false});
 door(by('bedroom'),0,1.83,.81);window(by('bedroom'),2,.67,1.8);door(by('second'),0,.44,.81);window(by('second'),2,.65,1.84);door(by('bath'),1,.65,.7);door(by('entry'),0,.35,.81);window(by('living'),2,.65,1.84);window(by('living'),1,.75,1.3);
 // Fixtures follow the source drawing schematically; hookups and clearances need site checks.
 by('bath').furniture=[Object.assign(C.furniture('toilet',.7,.08),{rotation:90}),C.furniture('washer',1.005,.02),C.furniture('basin',.03,.85),C.furniture('bath',.03,1.405)];
 by('bedroom').furniture=[C.furniture('bed',.12,3.1),C.furniture('wardrobe',2.35,2.45)];by('second').furniture=[C.furniture('sofa',3.5,2.8),C.furniture('table',3.5,4)];by('living').furniture=[C.furniture('kitchen',6.83,.08),C.furniture('table',7.6,2.2),C.furniture('sofa',6.85,4.8)];
 p.budgetPlanner={purpose:'daily',guests:4,budgetMode:'total',owned:{},pins:{},prices:{},checks:{},omitOptional:false,selected:'practical'};
 p.stageDays={survey:3,prepare:1,demolition:0,engineering:2,base:0,drying:0,waterproof:0,tile:0,finish:2,floor:0,fitout:10,handover:2};return p;}
function floorExample(){const clean=3.14*4.2,withWaste=clean*1.08,packs=Math.ceil(withWaste/2.2);return{width:3.14,length:4.2,area:C.round(clean,3),perimeter:14.68,waste:8,pack:2.2,packs,purchased:C.round(packs*2.2,2)};}
return{facts,project,floorExample};
});
