const tabButtons = document.querySelectorAll('.menu-tab-btn');

tabButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    tabButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    document.getElementById('italian-menu').hidden = true;
    document.getElementById('lebanese-menu').hidden = true;

    const category = button.dataset.category;
    document.getElementById(category + '-menu').hidden = false;
  });
});