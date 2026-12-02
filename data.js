// 所有时间、步行量和路径关系均为人工构造的 UI 示例，不是路网测算或运营数据。
export const campuses = [
  {id:'yanqi',name:'雁栖湖校区',short:'雁栖湖',code:'YQ',x:.72,y:.15,keyword:'中国科学院大学雁栖湖校区'},
  {id:'olympic',name:'奥运村校区',short:'奥运村',code:'AY',x:.56,y:.47,keyword:'中国科学院大学奥运村校区'},
  {id:'zhongguan',name:'中关村校区',short:'中关村',code:'ZG',x:.30,y:.59,keyword:'中国科学院大学中关村校区'},
  {id:'yuquan',name:'玉泉路校区',short:'玉泉路',code:'YQ·W',x:.16,y:.79,keyword:'中国科学院大学玉泉路校区'}
];
export const destinations = [
  ...campuses.map(c=>({...c,category:'校区',desc:'跨校区学习与交流'})),
  {id:'south',name:'北京南站',short:'北京南站',x:.57,y:.88,category:'车站',desc:'离京列车接驳',keyword:'北京南站'},
  {id:'west',name:'北京西站',short:'北京西站',x:.33,y:.84,category:'车站',desc:'离京列车接驳',keyword:'北京西站'},
  {id:'beijing',name:'北京站',short:'北京站',x:.78,y:.75,category:'车站',desc:'离京列车接驳',keyword:'北京站'},
  {id:'park',name:'奥林匹克森林公园',short:'奥森公园',x:.49,y:.34,category:'休闲',desc:'给周末一点绿色',keyword:'奥林匹克森林公园南园南门'},
  {id:'summer',name:'颐和园',short:'颐和园',x:.17,y:.42,category:'休闲',desc:'一段留给湖山的时间',keyword:'颐和园东宫门'}
];
export const hubs = [{id:'huairou',x:.74,y:.32,label:'接驳节点'},{id:'north',x:.65,y:.47,label:''},{id:'center',x:.55,y:.66,label:'城市连接'}];
const times = {
  yanqi:{olympic:108,zhongguan:125,yuquan:160,south:155,west:150,beijing:140,park:115,summer:145},
  olympic:{yanqi:108,zhongguan:42,yuquan:75,south:65,west:60,beijing:50,park:25,summer:60},
  zhongguan:{yanqi:125,olympic:42,yuquan:50,south:60,west:45,beijing:55,park:40,summer:35},
  yuquan:{yanqi:160,olympic:75,zhongguan:50,south:65,west:30,beijing:55,park:70,summer:60}
};
export function demoPlans(campusId,destinationId){
  if(campusId===destinationId)return [];
  const minutes=times[campusId]?.[destinationId];
  if(!minutes)return [];
  const long=campusId==='yanqi'||destinationId==='yanqi';
  return [
    {id:'fast',minutes,transfers:long?3:2,walk:long?820:650,title:'把时间用在目的地',modes:['bus','metro'],legs:[{mode:'walk',label:'步行至公共交通站点'},{mode:'bus',label:'公交接驳（示例）'},{mode:'metro',label:'城市轨道衔接（示例）'},{mode:'walk',label:'步行到达目的地'}]},
    {id:'less',minutes:minutes+20,transfers:long?2:1,walk:long?560:480,title:'少换一次，更从容',modes:['bus','metro'],legs:[{mode:'walk',label:'步行至公共交通站点'},{mode:'bus',label:'公交衔接（示例）'},{mode:'metro',label:'减少换乘的轨道组合（示例）'},{mode:'walk',label:'步行到达目的地'}]},
    {id:'walk',minutes:minutes+30,transfers:long?3:2,walk:280,title:'把步行留给风景',modes:['bus','metro'],legs:[{mode:'walk',label:'就近步行接驳'},{mode:'bus',label:'就近公交衔接（示例）'},{mode:'metro',label:'轨道与公交组合（示例）'},{mode:'walk',label:'短距离步行到达'}]}
  ];
}
export const modeLabels={bus:'公交',metro:'地铁',rail:'铁路',walk:'步行'};
export function getCampus(id){return campuses.find(c=>c.id===id)||campuses[0];}
export function getDestination(id){return destinations.find(d=>d.id===id);}
export function formatMinutes(n){const m=Math.round(n);return m>=60?`${Math.floor(m/60)}小时${m%60?`${m%60}分`:''}`:`${m}分钟`;}
