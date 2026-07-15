function askWhats(producto) {
  let msg = `Hola! Quiero cotizar: *${producto}* %0A¿Me das info porfa? 💖`;
  window.open(`https://wa.me/522321200139?text=${msg}`, '_blank');
}

function buyWhats(producto, precio) {
  let msg = `Hola! Quiero comprar: *${producto}* - *${precio}* %0A¿Me pasas los datos de pago? 💖`;
  window.open(`https://wa.me/522321200139?text=${msg}`, '_blank');
}

function sendTicket(e) {
  e.preventDefault();
  const name = document.getElementById('ticketName').value;
  const whatsapp = document.getElementById('ticketWhatsapp').value;
  const desc = document.getElementById('ticketDesc').value;

  let msg = `💖 *TICKET NIKARI SHOP*%0A%0A`;
  msg += `*Nombre:* ${name}%0A`;
  msg += `*WhatsApp:* ${whatsapp}%0A`;
  msg += `*Consulta:* ${desc}`;

  window.open(`https://wa.me/522321200139?text=${msg}`, '_blank');
  alert('✅ Enviado! Te respondo pronto');
  document.getElementById('ticketForm').reset();
}