const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  $('#burger').setAttribute('aria-expanded', open);
}
$('#burger').onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});
const dialog = $('dialog'), form = $('form');
document.querySelectorAll('.demo').forEach(button => button.onclick = () => {
  form.plan.selectedIndex = 0;
  if (button.dataset.plan) form.plan.value = button.dataset.plan;
  $('#edit').click();
  dialog.showModal();
});
$('#close').onclick = () => dialog.close();
$('#edit').onclick = () => {
  form.hidden = false;
  $('#draft').hidden = true;
};
form.onsubmit = event => {
  event.preventDefault();
  const {person,email,company,plan} = Object.fromEntries(new FormData(form));
  const body = `Please arrange a StackAdapt AI demo for ${company}.\nPlan: ${plan}\n${person} · ${email}`;
  $('#draft p').textContent = body;
  $('#draft a').href = 'mailto:hello@stackadaptai.com?subject=Demo%20request&body=' + encodeURIComponent(body);
  form.hidden = true;
  $('#draft').hidden = false;
  $('#draft a').focus();
};

if ($('#analytics')) {
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const data = [
    [4.82,48,326,[48,62,54,78,84,108],[17,19,21]],
    [3.65,57,295,[30,49,61,45,68,76],[15,17,14]],
    [2.91,69,240,[40,34,42,55,48,63],[12,14,16]]
  ];
  const months = ['Jan','Feb','Mar','Apr','May','Jun'];
  let channel = 0;
  const spend = $('#spend');
  function calculate() {
    const roas = data[channel][0];
    $('#amount').textContent = money(spend.value);
    $('output').textContent = `${$('#channels [aria-pressed=true]').textContent} · ${money(spend.value * roas)} estimated revenue · ${Math.round((roas * .6 - 1)*100)}% ROI`;
  }
  spend.oninput = calculate;
  function select(index) {
    channel = index;
    const [roas,cac,ltv,values,rates] = data[index];
    const labels = ['ROAS','CAC','LTV'];
    const figures = [roas+'x',money(cac),money(ltv)];
    $('#metrics').innerHTML = labels.map((label,i)=>`<div>${label}<strong>${figures[i]}</strong></div>`).join('');
    $('#signal').innerHTML = labels.map((label,i)=>`<a href="#analytics" class="tile"><div>${label}<strong>${figures[i]}</strong></div><svg viewBox="0 0 90 44" aria-hidden="true"><defs><linearGradient id="l${i}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".5"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="M1 34l11 -10 8 4 14 -14 11 8 8 -6 9 2 12 -12 6 4 9 -8V44H1Z" fill="url(#l${i})"/><path d="M1 34l11 -10 8 4 14 -14 11 8 8 -6 9 2 12 -12 6 4 9 -8" stroke="currentColor" fill="none" stroke-width="2.5"/></svg></a>`).join('');
    const chart = $('#chart');
    chart.setAttribute('aria-label',values.map((v,i)=>months[i]+' '+money(v*1000)).join(', '));
    chart.innerHTML = values.map((v,i)=>`<rect x="${29+i*118}" y="${150-v}" width="62" height="${v}" rx="5" fill="#075fff"/><text x="${60+i*118}" y="${136-v}">$${v}k</text><text x="${60+i*118}" y="178">${months[i]}</text>`).join('') +
      '<polyline stroke="#74e6ff" stroke-width="3" fill="none" points="'+values.map((v,i)=>[60+i*118,150-v].join(',')).join(' ')+'"/>';
    $('tbody').innerHTML = rates.map((rate,i)=>`<tr><td>${months[i+3]}</td><td>${Math.round(values[i+3]*1000/roas/cac)}</td><td>${rate}%</td><td>${money(values[i+3]*1000)}</td></tr>`).join('');
    calculate();
  }
  function bindSwitch(id,action) {
    const buttons = document.querySelectorAll(id+' button');
    buttons.forEach((b,i)=> b.onclick = () => {
      buttons.forEach(other=>other.setAttribute('aria-pressed',other===b));
      action(i);
    });
    buttons[0].click();
  }
  bindSwitch('#channels',select);
  bindSwitch('#billing',annual=>{
    document.querySelectorAll('[data-price]').forEach(el=>el.textContent=money(el.dataset.price*(annual?.8:1)));
    $('#term').textContent = annual?'Billed annually in USD':'Billed monthly in USD';
  });
  const pause = $('#pause');
  function motion(stop) {
    $('.scene').classList.toggle('paused',stop);
    pause.textContent = stop?'▶':'Ⅱ';
    pause.setAttribute('aria-label',stop?'Play animation':'Pause animation');
  }
  pause.onclick = ()=>motion(!$('.scene').classList.contains('paused'));
  motion(matchMedia('(prefers-reduced-motion: reduce)').matches);
}
