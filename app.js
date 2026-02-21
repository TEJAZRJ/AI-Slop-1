const form = document.getElementById('qr-form');
const input = document.getElementById('text-input');
const output = document.getElementById('qr-output');
const clearBtn = document.getElementById('clear-btn');

let qrCode;

function renderQr(text) {
  output.innerHTML = '';
  qrCode = new QRCode(output, {
    text,
    width: 256,
    height: 256,
    correctLevel: QRCode.CorrectLevel.M,
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  renderQr(value);
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  output.innerHTML = '';
  input.focus();
});

renderQr('https://example.com');
