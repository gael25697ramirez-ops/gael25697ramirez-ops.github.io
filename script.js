const targetMs = 1798027200 * 1000;
const digits = document.querySelector('#countdown');
const statusText = document.querySelector('#status');
const action = document.querySelector('#launch-action');

function update() {
  const seconds = Math.max(0, Math.ceil((targetMs - Date.now()) / 1000));
  digits.hidden = seconds === 0;
  action.hidden = seconds > 0;

  if (seconds > 0) {
    const days = Math.floor(seconds / 86400);
    const clock = [3600, 60, 1].map((unit, i) =>
      String(Math.floor(seconds / unit) % (i ? 60 : 24)).padStart(2, '0')
    );
    digits.textContent = `${days}d ${clock.join(':')}`;
  } else {
    statusText.textContent = 'We are live.';
  }
}

update();
setInterval(update, 1000);
