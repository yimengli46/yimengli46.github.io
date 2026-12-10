(()=>{
const palette=['#087d83','#536fba','#c17b32'];
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const svgEl=(tag,attrs,text)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text!==undefined)n.textContent=text;return n};
for(const host of document.querySelectorAll('[data-experiment]')){
 const measured=host.dataset.experiment==='m1';
 const head=el('div',undefined,'experiment-head');head.append(el('h3','Experimental dashboard'),el('span',measured?'REPORTED MEASUREMENTS':'SYNTHETIC · NOT MEASURED',measured?'measured-tag':'sample-tag'));host.append(head);
 const grid=el('div',undefined,'experiment-grid');host.append(grid);
 for(const c of (window.EXPERIMENT_DATA?.[host.dataset.experiment]||[])){
  const card=el('article',undefined,'exp-chart');grid.append(card);card.append(el('h4',c.title),el('p',c.unit));
  const svg=svgEl('svg',{viewBox:'0 0 440 235',role:'img','aria-label':c.title+(measured?' (reported measurements)':' (synthetic data)')});card.append(svg);
  const left=49,right=425,top=15,bottom=176,w=right-left,h=bottom-top;
  const max=Math.max(...c.series.flatMap(s=>s.values));const cap=c.unit.includes('%')?100:c.unit==='MRR'?1:Math.ceil(max*1.08/(10**Math.floor(Math.log10(max))))*10**Math.floor(Math.log10(max));
  const y=v=>bottom-v/cap*h;const step=w/c.labels.length;const x=i=>left+step*(i+.5);
  for(let j=0;j<=4;j++){let v=cap*j/4;svg.append(svgEl('line',{x1:left,y1:y(v),x2:right,y2:y(v),stroke:'#dce3ea'}),svgEl('text',{x:left-7,y:y(v)+4,'text-anchor':'end','font-size':10,fill:'#526275'},Number(v.toPrecision(3)).toString()));}
  c.labels.forEach((label,i)=>{const t=svgEl('text',{x:x(i),y:bottom+12,'font-size':10,fill:'#526275','text-anchor':'end',transform:`rotate(-28 ${x(i)} ${bottom+12})`},label);svg.append(t)});
  c.series.forEach((s,j)=>{const color=palette[j%palette.length];if(c.kind==='line'){svg.append(svgEl('polyline',{points:s.values.map((v,i)=>`${x(i)},${y(v)}`).join(' '),fill:'none',stroke:color,'stroke-width':2.5}));}s.values.forEach((v,i)=>{let mark;if(c.kind==='line'){mark=svgEl('circle',{cx:x(i),cy:y(v),r:3.5,fill:color});}else{let bw=Math.min(44,step*.75/c.series.length);mark=svgEl('rect',{x:x(i)+(j-(c.series.length-1)/2)*bw-bw/2,y:y(v),width:bw-2,height:bottom-y(v),rx:2,fill:color});}mark.append(svgEl('title',{},`${c.labels[i]} · ${s.name}: ${v} ${c.unit}`));svg.append(mark);});});
  const legend=el('div',undefined,'exp-legend');c.series.forEach((s,j)=>{const item=el('span');const dot=el('i');dot.style.background=palette[j%palette.length];item.append(dot,document.createTextNode(s.name));legend.append(item)});card.append(legend,el('p',c.note||'Illustrative values only; replace with actual experiment logs.'));
  const details=el('details');details.append(el('summary','View numeric data'));const table=el('table');const row=el('tr');row.append(el('th','Setting'));c.series.forEach(s=>row.append(el('th',s.name)));table.append(row);c.labels.forEach((l,i)=>{const r=el('tr');r.append(el('td',l));c.series.forEach(s=>r.append(el('td',String(s.values[i]))));table.append(r)});details.append(table);card.append(details);
 }
}
})();
