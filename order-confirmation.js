document.addEventListener('DOMContentLoaded',()=>{
 'use strict';
 const box=document.getElementById('order-receipt'),message=document.getElementById('confirmation-message');let receipt;
 try{receipt=JSON.parse(sessionStorage.getItem('boundless_order_receipt'));}catch{}
 if(!receipt||!Array.isArray(receipt.items)||!Number.isFinite(Number(receipt.created))||!Number.isFinite(receipt.total)||Date.now()-Number(receipt.created)>30*60*1000||Date.now()<Number(receipt.created)){
   if(message)message.textContent='Dacă ai trimis o comandă, verifică mesajul de confirmare din email. Pentru întrebări despre o comandă existentă, contactează-ne pe WhatsApp.';box.hidden=true;return;
 }
 const {esc,money,itemHtml}=window.OrderSummary;
 box.innerHTML='<h2>Rezumatul comenzii</h2><p>Număr comandă: <strong>'+esc(receipt.orderId)+'</strong></p>'+receipt.items.map(itemHtml).join('')+'<p class="summary-row"><span>Produse</span><strong>'+esc(money(receipt.subtotal))+'</strong></p><p class="summary-row"><span>Livrare</span><strong>'+esc(money(receipt.shipping))+'</strong></p><p class="summary-row"><span>Total comandă</span><strong>'+esc(money(receipt.total))+'</strong></p><p class="flow-note">'+(receipt.shipping?'50% avans după confirmare; diferența de 50% înainte de expediere.':'Produse digitale: 100% avans după confirmare, înainte de realizare.')+'</p>';
 box.hidden=false;
});
