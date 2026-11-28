const steps = ['Plano', 'Drinks', 'Adicionais', 'Resumo'];
const paths = ['inicio', 'plano', 'drinks', 'adicionais', 'resumo'];
const drinks = groups.flatMap(group => group.drinks);
const planInfo = {
  Essencial: {
    label: 'Opção completa & descontraída', intro: 'Tudo que sua festa precisa com sabor, cuidado e alegria',
    menu: 'Escolha 5 drinks que sua turma mais curte', count: 5, bottles: 'Rótulos nacionais de qualidade e confiança',
    details: [
      ['Estrutura completa do bar', 'A gente chega antes, monta o balcão e deixa tudo pronto pra receber seus convidados.'],
      ['Bartender da nossa equipe', 'Atendimento atencioso, acolhedor e com sorriso no rosto pra ninguém ficar esperando.'],
      ['Xaropes e insumos artesanais', 'Frutas frescas do dia e xaropes que a gente mesmo prepara com receita de família.'],
      ['Rodadas de shots', 'Aquele brinde coletivo na pista pra juntar todo mundo e animar a festa.'],
      ['5 drinks à sua escolha', 'Você monta a sua carta personalizada com as opções que mais combinam com seu evento.'],
      ['Copos descartáveis premium', 'Práticos, firmes e seguros pra curtir a noite toda sem preocupação.']
    ]
  },
  Black: {
    label: 'Opção com vidro & importados', intro: 'Pra quem quer taças na mão, canecas de cobre e rótulos importados',
    menu: 'Até 7 drinks à sua escolha (mais variedade pros convidados)', count: 7, bottles: 'Rótulos importados selecionados',
    details: [
      ['Tudo do Plano Essencial', 'Toda a estrutura, nossa equipe atenciosa, insumos frescos e rodadas de shot inclusos.'],
      ['Serviço todinho em vidro', 'Taças elegantes, copos de vidro e as clássicas canecas de cobre pro Moscow Mule.'],
      ['Equipe recolhendo no salão', 'A gente cuida do recolhimento contínuo pra manter suas mesas sempre limpas e agradáveis.'],
      ['Bebidas importadas selecionadas', 'Destilados importados clássicos pra quem aprecia um rótulo especial.'],
      ['Até 7 drinks à sua escolha', 'Mais liberdade na carta pra agradar a todos os gostos da sua turma.']
    ]
  }
};
const headings = [
  [],
  ['Mais que drinks, boas conexões.', 'Como você quer o seu bar?', 'A gente pensou em dois jeitos simples de cuidar da sua festa. Escolha o que combina mais com você:'],
  ['A alma de Goiás em cada brinde', 'Escolha os drinks da sua festa', 'Receitas que a gente prepara com carinho, frutas frescas e xaropes artesanais feitos por nós.'],
  ['Sabores que contam histórias', 'Quer colocar algum agrado a mais?', 'Detalhes especiais pra quem quer dar um toque a mais na comemoração (opcional).'],
  ['Goiás no copo e no coração', 'O seu bar tá montado', 'Dá uma conferida em tudo. Ficou do jeitinho que você queria? Envia pra gente no WhatsApp pra conversarmos sobre a sua data e detalhes da festa.']
];
const featured = ['piri-sunset', 'chao-goiano', 'flamboyant'];
const app = document.querySelector('#app');
let filter = 'all';
let featureIndex = 0;
let route = 0;
let stored = {};
try { stored = JSON.parse(sessionStorage.getItem('gyn-carta') || '{}') || {}; } catch {}
const chosen = (list, catalog) => new Set(Array.isArray(list) ? list.filter(id => catalog.some(item => item.id === id)) : []);
const state = {
  plan: stored.plan === 'Black' ? 'Black' : 'Essencial',
  drinks: chosen(stored.drinks, drinks), extras: chosen(stored.extras, extras)
};
function save() {
  try { sessionStorage.setItem('gyn-carta', JSON.stringify({ plan: state.plan, drinks: [...state.drinks], extras: [...state.extras] })); } catch {}
}
const limit = () => planInfo[state.plan].count;
const valid = () => state.plan === 'Black' ? state.drinks.size >= 1 && state.drinks.size <= 7 : state.drinks.size === 5;
const photo = (id, cls = '', alt = '', lazy = true) => {
  const responsive = id === 'piri-sunset'
    ? 'srcset="assets/piri-sunset-610.webp 402w, assets/piri-sunset.webp 725w" sizes="(max-width:640px) 165px, 260px"'
    : '';
  return `<img class="${cls}" src="assets/${id}.webp" ${responsive} alt="${alt}" decoding="async" ${lazy ? 'loading="lazy"' : ''}>`;
};
function poster() {
  const id = featured[featureIndex];
  const group = groups.find(g => g.drinks.some(d => d.id === id));
  const item = group.drinks.find(d => d.id === id);
  return `<div class="print-photo">${photo(id, 'cover-drink', item.name, false)}</div>
    <div class="print-caption"><div><span class="micro">${group.name}</span><strong>${item.name}</strong></div>
    <div class="dots" aria-label="Drinks em destaque">${featured.map((id,i)=>`<button type="button" data-feature="${i}" aria-label="Ver ${drinks.find(d=>d.id===id).name}" aria-pressed="${featureIndex===i}"></button>`).join('')}</div></div>`;
}
function home() {
  return `<div class="cover wrap">
    <div class="cover-copy"><div class="eyebrow"><span class="little-line"></span>Coquetelaria goiana</div>
    <h1 tabindex="-1" aria-label="Gyn Fast Drinks"><span class="big-gyn">GYN</span><i>Fast Drinks</i></h1>
    <div class="brand-words">Artesanal <b>✳</b> Afetiva <b>✳</b> Goiana</div>
    <p class="cover-phrase">A alma de Goiás em cada brinde</p>
    <button class="primary start" data-go="1"><span class="mini-glass" aria-hidden="true">♧</span>clique para começar sua seleção</button></div>
    <figure class="poster" aria-label="Drink em destaque">${poster()}</figure>
  </div>
  <section class="journey wrap" aria-label="Etapas da sua seleção"><span class="journey-label">Sua seleção</span><ol>${steps.map((s,i)=>`<li><span>0${i+1}</span>${s}</li>`).join('')}</ol></section>`;
}
function progress() {
  return `<nav class="steps" aria-label="Etapas da seleção"><ol class="wrap">${steps.map((name,i) => `<li class="${i+1===route?'active':i+1<route?'done':''}"><button data-go="${i+1}" ${i+1>route?'disabled':''} ${i+1===route?'aria-current="step"':''}><span>${i+1<route?'✓':'0'+(i+1)}</span>${name}</button></li>`).join('')}</ol></nav>`;
}
function head() {
  const [motto,title,desc]=headings[route];
  return `<div class="step-intro"><div class="eyebrow"><span class="little-line"></span>${route===4?'Tudo pronto!':`Passo ${route} de 3`}</div><h1 tabindex="-1">${title}</h1><p>${desc}</p><i>${motto}</i></div>`;
}
function planPage() {
  return `<div class="plans">${Object.entries(planInfo).map(([name,p])=>`<article class="plan ${state.plan===name?'picked':''}">
    <label class="plan-select"><input type="radio" name="plan" value="${name}" ${state.plan===name?'checked':''}>
    <span class="plan-art ${name.toLowerCase()}">${photo(name==='Black'?'moscow-mule':'chao-goiano','plan-photo', '', false)}</span>
    <span class="plan-heading"><span class="eyebrow">${p.label}</span><strong>${name}</strong><span>${p.intro}</span></span></label>
    <div class="plan-body"><div class="allowance"><b>${p.count}</b><div><span class="micro">Carta de drinks</span><strong>${p.menu}</strong></div></div>
    <ul class="features">${p.details.map(([a,b])=>`<li><strong>${a}</strong><p>${b}</p></li>`).join('')}</ul>
    <p class="bottles"><span class="micro">Bebidas:</span>${p.bottles}</p></div></article>`).join('')}</div>`;
}
function drinkStatus() {
  const n = state.drinks.size, max = limit();
  if (n > max) return `Remova ${n-max} ${n-max===1?'drink':'drinks'} para continuar.`;
  if (state.plan==='Black') return 'Escolha até 7 drinks';
  return n===5?'Seleção completa':`Escolha exatamente 5 drinks (faltam ${5-n})`;
}
function card(item, extra = false) {
  const selected=(extra ? state.extras : state.drinks).has(item.id);
  const blocked=!extra && !selected && state.drinks.size>=limit();
  return `<label class="item ${selected?'picked':''}"><input type="checkbox" data-${extra?'extra':'drink'}="${item.id}" ${selected?'checked':''} ${blocked?'disabled':''} aria-label="${item.name}">
    <span class="item-art tone-${item.id.length%4}">${photo(item.id)}</span>
    <span class="item-body"><strong>${item.name}</strong><span class="description">${item.desc}</span>
    ${item.tags?`<span class="tags">${item.tags.map(t=>`<span>${t}</span>`).join('')}</span>`:item.id==='drinks-sobremesa'?'<span class="tags"><span>⚠ Alcoólico</span></span>':''}</span></label>`;
}
function drinkGroups() {
  return groups.filter(g=>filter==='all'||g.id===filter).map(g=>`<section class="group"><div class="group-title"><h2>${g.name}</h2>${g.id==='kids'?'<small>(Sem Álcool)</small>':''}</div><p>${g.desc}</p><div class="cards">${g.drinks.map(d=>card(d)).join('')}</div></section>`).join('');
}
function drinkPage() {
  return `<div class="counter"><strong id="count"></strong><span id="message"></span><progress id="meter" max="${limit()}" value="${state.drinks.size}" aria-label="Drinks selecionados"></progress></div>
    <div class="filters" role="group" aria-label="Categoria de drinks">${[{id:'all',name:'Todos os Drinks'},...groups].map(g=>`<button data-filter="${g.id}" aria-pressed="${filter===g.id}">${g.name}</button>`).join('')}</div>
    <div id="groups">${drinkGroups()}</div>`;
}
const selectedItems = (catalog, set) => catalog.filter(item=>set.has(item.id));
function summary() {
  const list = (items, empty='') => `<ul>${items.length?items.map(item=>`<li>${item.name}</li>`).join(''):`<li><i>${empty}</i></li>`}</ul>`;
  return `<section class="receipt"><div class="receipt-head">${photo('marca','', '',false)}<h2>Meu Bar GYN FAST</h2><span class="eyebrow">Seleção de celebração</span></div>
    <section><h3>Plano Escolhido</h3><button class="edit" data-go="1">Alterar plano</button><p class="plan-badge">★ &nbsp; PLANO ${state.plan.toUpperCase()}</p></section>
    <section><h3>Drinks Escolhidos</h3><button class="edit" data-go="2">Alterar drinks</button>${list(selectedItems(drinks,state.drinks))}</section>
    <section><h3>Adicionais de Interesse</h3><button class="edit" data-go="3">Alterar adicionais</button>${list(selectedItems(extras,state.extras),'Nenhum adicional selecionado')}</section>
    <p class="contact-note">🍹 <strong>Conversa com a gente:</strong> Ao enviar sua seleção, nós vamos bater um papo no WhatsApp pra ver se a sua data tá livre e combinar todos os detalhes.</p>
    <a class="primary send" target="_blank" rel="noopener noreferrer" href="https://wa.me/5562981505196?text=${encodeURIComponent(selectionText())}">🍹 ENVIAR MINHA SELEÇÃO PELO WHATSAPP</a><button class="copy" data-copy>📋 Copiar seleção em texto</button></section>`;
}
function selectionText() {
  return ['Meu Bar GYN FAST','Seleção de celebração','', 'Plano Escolhido: '+state.plan,'','Drinks Escolhidos', ...selectedItems(drinks,state.drinks).map(d=>'• '+d.name),'','Adicionais de Interesse',...(state.extras.size?selectedItems(extras,state.extras).map(e=>'• '+e.name):['Nenhum adicional selecionado'])].join('\n');
}
function bar() {
  const ct=['','Avançar para Escolha dos Drinks','Avançar para Adicionais','Ver Resumo do Meu Bar'];
  return `<div class="actions"><div class="wrap">${route===2?'<span id="bar-count" aria-live="polite" aria-atomic="true"></span>':''}<button class="back" data-go="${route-1}">Voltar</button>${route<4?`<button class="primary" id="next" data-go="${route+1}">${ct[route]}</button>`:''}</div></div>`;
}
function syncDrinks() {
  document.querySelector('#count').textContent=state.drinks.size+' de '+limit()+' drinks';
  document.querySelector('#bar-count').textContent=document.querySelector('#count').textContent;
  document.querySelector('#message').textContent=drinkStatus();
  document.querySelector('#meter').value=state.drinks.size;
  document.querySelector('#next').disabled=!valid();
  document.querySelectorAll('[data-drink]').forEach(box=>{
    const on=state.drinks.has(box.dataset.drink);
    box.checked=on; box.disabled=!on && state.drinks.size>=limit();
    box.closest('label').classList.toggle('picked',on);
  });
}
function render(focus=false) {
  let index=paths.indexOf(location.hash.slice(1));
  route=Math.max(0,index);
  if(route>=3 && !valid()) {route=2; history.replaceState(null,'','#drinks');}
  document.body.classList.toggle('in-menu',route>0);
  document.title=(route?steps[route-1]:'Carta interativa')+' · GYN Fast Drinks';
  app.innerHTML=route ? progress()+'<div class="wrap page">'+head()+[null,planPage,drinkPage,()=>`<div class="cards extras">${extras.map(e=>card(e,true)).join('')}</div>`,summary][route]()+'</div>'+bar() : home();
  if(route===2) syncDrinks();
  if(focus){window.scrollTo(0,0);app.querySelector('h1').focus({preventScroll:true});}
}
app.addEventListener('change',e=>{
  const box=e.target;
  if(box.name==='plan') {
    state.plan=box.value;
    document.querySelectorAll('.plan').forEach(p=>p.classList.toggle('picked',p.contains(box)));
  } else if(box.dataset.drink || box.dataset.extra) {
    const id=box.dataset.drink || box.dataset.extra, set=box.dataset.drink?state.drinks:state.extras;
    if(box.checked) set.add(id); else set.delete(id);
    box.closest('label').classList.toggle('picked',box.checked);
    if(box.dataset.drink) syncDrinks();
  }
  save();
});
let toastTimer;
function notice(msg) {
  const el=document.querySelector('#notice');el.textContent=msg;el.classList.add('visible');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2600);
}
app.addEventListener('click',async e=>{
  const btn=e.target.closest('button');
  if(!btn||btn.disabled) return;
  if(btn.hasAttribute('data-go')) location.hash=paths[Number(btn.dataset.go)];
  if(btn.hasAttribute('data-feature')) {
    featureIndex=Number(btn.dataset.feature); app.querySelector('.poster').innerHTML=poster();
    app.querySelector('[data-feature="'+featureIndex+'"]').focus({preventScroll:true});
  }
  if(btn.dataset.filter) {
    filter=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    document.querySelector('#groups').innerHTML=drinkGroups();syncDrinks();
  }
  if(btn.hasAttribute('data-copy')) {
    const value=selectionText();
    try {await navigator.clipboard.writeText(value);notice('Seleção copiada!');}
    catch {const field=document.createElement('textarea');field.value=value;btn.after(field);field.select();
      if(document.execCommand('copy')) {field.remove();notice('Seleção copiada!');}else {notice('Selecione o texto para copiar.');}}
  }
});
window.addEventListener('hashchange',()=>render(true));
render();
