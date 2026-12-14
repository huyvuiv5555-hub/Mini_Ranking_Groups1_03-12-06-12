'use strict';
(() => {
  const data = window.RANKING_DATA;
  const q = (id) => document.getElementById(id);
  const all = [...data.winners].sort((a,b)=>a.rank-b.rank);
  const other = all.filter(item => item.rank>5);
  let query = '', limit = 20;
  const currency = value => new Intl.NumberFormat('vi-VN').format(value) + 'đ';
  const normalize = value => String(value ?? '').trim().replace(/^@/,'').toLowerCase();
  const node=(tag,cls,content)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(content!==undefined)el.textContent=content;
    return el;
  };
  function handle(item) {
    return node('span','handle'+(item.handle?'':' missing'),item.handle?'@'+item.handle:'Đang cập nhật');
  }
  function prize(item) {
    const el=node('div','prize');
    el.append(node('span','amount',currency(item.reward)),node('span','reward-label','Coupon quảng bá Video'));
    return el;
  }
  q('group-name').textContent=data.group;
  q('period').textContent=data.period;
  document.title='Vinh danh Nhà sáng tạo | '+data.group;
  all.filter(item=>item.rank<=5).forEach(item=>{
    const row=node('div','top-row');
    const badge=node('span','rank-badge');
    if(item.rank<=3){
      const medal=node('span','medal',['🥇','🥈','🥉'][item.rank-1]);
      medal.setAttribute('aria-hidden','true');
      badge.append(medal);
    }
    badge.append(document.createTextNode(String(item.rank)));
    row.append(badge,handle(item),prize(item));
    q('top-list').append(row);
  });
  data.rewardTiers.forEach(tier=>{
    const card=node('article','reward-card');
    const crown=node('div','crown',tier.start===1?'👑':'🎀');
    crown.setAttribute('aria-hidden','true');
    card.append(crown,node('h3','', 'Top '+tier.start+' – '+tier.end),node('span','reward-label','Coupon quảng bá Video'),node('strong','amount',currency(tier.reward)));
    q('reward-grid').append(card);
  });
  function render(){
    const matching = query ? all.filter(item=>item.handle&&normalize(item.handle).includes(query)) : other;
    const visible=matching.slice(0,limit);
    const body=q('ranking-list');
    body.replaceChildren();
    for(const item of visible){
      const tr=node('tr');
      const rank=node('td','',String(item.rank));
      const name=node('td');name.append(handle(item));
      const reward=node('td');reward.append(prize(item));
      tr.append(rank,name,reward);body.append(tr);
    }
    q('empty').hidden=matching.length!==0;
    q('show-more').hidden=visible.length>=matching.length;
    q('clear-search').hidden=!query;
    q('results-info').textContent=query
      ? (matching.length ? 'Tìm thấy '+matching.length+' kết quả'+(visible.length<matching.length?' · Hiển thị '+visible.length:'') : 'Không tìm thấy kết quả')
      : 'Top 6 – '+(other.at(-1)?.rank??5)+' · Hiển thị '+visible.length+'/'+other.length+' thứ hạng';
  }
  function applySearch(){query=normalize(q('search').value);limit=20;render();}
  q('search-form').addEventListener('submit',e=>{e.preventDefault();applySearch();});
  q('search').addEventListener('input',applySearch);
  q('clear-search').addEventListener('click',()=>{q('search').value='';applySearch();q('search').focus();});
  q('show-more').addEventListener('click',()=>{limit+=25;render();});
  render();
})();
