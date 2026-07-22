const moodButtons = document.querySelectorAll('[data-mood]');
const spotButtons = document.querySelectorAll('[data-spot]');
const selectedMood = document.getElementById('selectedMood');
const selectedSpot = document.getElementById('selectedSpot');

moodButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    moodButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    selectedMood.textContent = button.textContent;
    storageSet('ophiliaMood', button.dataset.mood);
  });
});

spotButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    spotButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    selectedSpot.textContent = button.textContent;
    storageSet('ophiliaSpot', button.dataset.spot);
  });
});
