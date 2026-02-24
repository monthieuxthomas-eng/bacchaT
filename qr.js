// ...existing code...
// QR code generator (vanilla JS)
window.generateQR = function(text, qrId) {
  const qrDiv = document.getElementById(qrId);
  if (!qrDiv) return;
  qrDiv.innerHTML = '';
  new QRCode(qrDiv, {
    text: text,
    width: 100,
    height: 100,
    colorDark: '#000',
    colorLight: '#fff',
    correctLevel: QRCode.CorrectLevel.H
  });
};

window.downloadTicket = function(idx) {
  const qrDiv = document.getElementById('qr-' + idx);
  const canvas = qrDiv.querySelector('canvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = 'ticket-baccha-' + idx + '.png';
  link.click();
};