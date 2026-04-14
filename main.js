const h1 = document.querySelector('h1');
const button = document.querySelectorAll('button');

const callback = event => {
  const value = parseInt(h1.innerHTML);
  h1.innerHTML = value + (event.target.id === 'increase' ? +1 : -1);
};

buttons.forEach(button => {
  button.addEventListener('click', callback);
});
