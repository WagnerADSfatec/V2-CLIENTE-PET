document.addEventListener('click', function (event) {
  const dropdown = document.querySelector('.dropdown');
  const checkbox = dropdown.querySelector('input[type="checkbox"]');

  // Se o clique for fora do dropdown, desmarca o checkbox
  if (!dropdown.contains(event.target)) {
    checkbox.checked = false;
  }
});