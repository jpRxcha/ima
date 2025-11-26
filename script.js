document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.slider');
  const depoisImg = document.querySelector('.imagem.depois');

  if (slider && depoisImg) {
    slider.addEventListener('input', (e) => {
      const valor = e.target.value;
      const porcentagem = 100 - valor;
      depoisImg.style.clipPath = `inset(0 ${porcentagem}% 0 0)`;
    });
  }
});