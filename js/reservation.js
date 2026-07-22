const guestCount = document.getElementById('guestCount');
const decreaseGuests = document.getElementById('decreaseGuests');
const increaseGuests = document.getElementById('increaseGuests');

let guests = 1;

decreaseGuests.addEventListener('click', function () {
  if (guests > 1) {
    guests = guests - 1;
    guestCount.innerHTML = guests;
  }
});

increaseGuests.addEventListener('click', function () {
  if (guests < 20) {
    guests = guests + 1;
    guestCount.innerHTML = guests;
  }
});

const reserveForm = document.getElementById('reserveForm');
const reserveSuccess = document.getElementById('reserveSuccess');
const confirmedGuests = document.getElementById('confirmedGuests');

reserveForm.addEventListener('submit', function (event) {
  event.preventDefault();

  confirmedGuests.textContent = guests;
  reserveForm.hidden = true;
  reserveSuccess.hidden = false;
});