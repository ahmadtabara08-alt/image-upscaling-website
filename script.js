document.querySelector('form').addEventListener('submit', function(event) {
  event.preventDefault();

  const fileInput = document.querySelector('input[type="file"]');
  const file = fileInput.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const resultImage = document.querySelector('#result-image');
      resultImage.src = e.target.result;
      document.querySelector('#result-section').style.display = 'block';
    }
    reader.readAsDataURL(file);
  }
});
