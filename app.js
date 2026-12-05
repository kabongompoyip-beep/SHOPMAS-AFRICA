const $=id=>document.getElementById(id);
const KEY='shopmaster_africa_v1';
let db=JSON.parse(localStorage.getItem(KEY)||'{"products":[],"sales":[],"expenses":[],"debts":[]}');
const money=(n,c='USD')=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:c,maximumFractionDigits:2}).format(Number(n)||0);
const today=()=>new Date().toISOString().slice(0,10);
function save(){localStorage.setItem(KEY,JSON.stringify(db));render()}
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function go(view){document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));$(view).classList.remove('hidden');document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.view===view));}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>go(b.dataset.view)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
$('addProductBtn').onclick=()=>$('productDialog').showModal();
$('productForm').onsubmit=e=>{e.preventDefault();db.products.push({id:Date.now(),name:$('productName').value.trim(),cost:+$('productCost').value,price:+$('productPrice').value,stock:+$('productStock').value,alert:+$('productAlert').value||5});e.target.reset();$('productDialog').close();save();toast('Produit ajouté avec succès')};
function render(){
 const products=db.products,sales=db.sales,expenses=db.expenses;
 const ts=sales.filter(x=>x.date===today()),te=expenses.filter(x=>x.date===today());
 $('todaySales').textContent=money(ts.reduce((a,x)=>a+x.total,0),'USD');
 $('todayProfit').textContent=money(ts.reduce((a,x)=>a+x.profit,0),'USD');
 $('todayExpenses').textContent=money(te.reduce((a,x)=>a+x.amount,0),'USD');
 $('stockValue').textContent=money(products.reduce((a,x)=>a+x.stock*x.cost,0),'USD');
 $('salesCount').textContent=ts.length+' vente(s) aujourd’hui';
 $('productCount').textContent=products.length+' produit(s)';
 $('productRows').innerHTML=products.map(p=>`<tr><td><b>${esc(p.name)}</b></td><td>${money(p.cost)}</td><td>${money(p.price)}</td><td>${p.stock} ${p.stock<=p.alert?'<span class="pill">Stock bas</span>':''}</td><td><button class="text-btn" onclick="removeProduct(${p.id})">Supprimer</button></td></tr>`).join('');
 $('noProducts').classList.toggle('hidden',products.length>0);
 $('saleProduct').innerHTML='<option value="">Choisir un produit</option>'+products.map(p=>`<option value="${p.id}">${esc(p.name)} — ${money(p.price)}</option>`).join('');
 $('lowStock').innerHTML=products.filter(p=>p.stock<=p.alert).map(p=>`<div class="list-row"><span>${esc(p.name)}</span><span class="pill">${p.stock} restant(s)</span></div>`).join('')||'<div class="empty">Aucun produit à surveiller.</div>';
 $('recentActivity').innerHTML=sales.slice(-5).reverse().map(s=>`<div class="list-row"><span>${esc(s.product)}<small>${s.date} · ${s.qty} unité(s)</small></span><b>${money(s.total,s.currency)}</b></div>`).join('')||'<div class="empty">Vos ventes apparaîtront ici.</div>';
 $('saleRows').innerHTML=sales.slice().reverse().map(s=>`<tr><td>${s.date}</td><td>${esc(s.product)}</td><td>${s.qty}</td><td>${money(s.total,s.currency)}</td><td>${esc(s.method)}</td></tr>`).join('');
 $('noSales').classList.toggle('hidden',sales.length>0);
 $('expenseRows').innerHTML=expenses.slice().reverse().map(x=>`<div class="list-row"><span>${esc(x.name)}<small>${x.date}</small></span><b>${money(x.amount,x.currency)}</b></div>`).join('');
 $('noExpenses').classList.toggle('hidden',expenses.length>0);
 $('debtRows').innerHTML=db.debts.slice().reverse().map(x=>`<div class="list-row"><span>${esc(x.customer)}<small>Crédit enregistré · ${x.date}</small></span><b>${money(x.amount,x.currency)}</b></div>`).join('');
 $('noDebts').classList.toggle('hidden',db.debts.length>0);
 updateTotal();
}
function updateTotal(){const p=db.products.find(x=>x.id==+$('saleProduct').value);$('saleTotal').textContent=p?money(p.price*(+$('saleQty').value||0)):'$0.00'}
$('saleProduct').onchange=updateTotal;$('saleQty').oninput=updateTotal;
$('saleForm').onsubmit=e=>{e.preventDefault();const p=db.products.find(x=>x.id===+$('saleProduct').value),qty=+$('saleQty').value;if(!p||qty<1)return;if(p.stock<qty){toast('Stock insuffisant');return}const currency=$('saleCurrency').value;db.sales.push({id:Date.now(),product:p.name,qty,total:p.price*qty,profit:(p.price-p.cost)*qty,currency,method:$('saleMethod').value,date:today()});p.stock-=qty;e.target.reset();updateTotal();save();toast('Vente enregistrée')};
$('expenseForm').onsubmit=e=>{e.preventDefault();db.expenses.push({name:$('expenseName').value.trim(),amount:+$('expenseAmount').value,currency:$('expenseCurrency').value,date:today()});e.target.reset();save();toast('Dépense enregistrée')};
$('debtForm').onsubmit=e=>{e.preventDefault();db.debts.push({customer:$('debtCustomer').value.trim(),amount:+$('debtAmount').value,currency:$('debtCurrency').value,date:today()});e.target.reset();save();toast('Crédit client enregistré')};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
window.removeProduct=id=>{if(confirm('Supprimer ce produit ?')){db.products=db.products.filter(p=>p.id!==id);save();toast('Produit supprimé')}};
$('exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='shopmaster-sauvegarde.json';a.click();URL.revokeObjectURL(url);toast('Sauvegarde exportée')};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
render();