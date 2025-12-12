// const valueDisplay = document.querySelector('#value');
// const btns = document.querySelectorAll('.btn');
// let count = 0;

// btns.forEach((btn) => {
//   btn.addEventListener('click', (e) => {
//     const style = e.currentTarget.classList;
//     if (style.contains('decrease')) {
//       count--;
//     } else if (style.contains('increase')) {
//       count++;
//     } else {
//       count = 0;
//     }

//     if (count > 0) {
//       value.style.color = 'green';
//     } else if (count < 0) {
//       value.style.color = 'red';
//     } else {
//       value.style.color = '#222';
//     }
//     value.textContent = count;
//   });
// });

const displayValue = document.querySelector('#value');
const increaseBtn = document.querySelector('.increase');
const decreaseBtn = document.querySelector('.decrease');
const resetBtn = document.querySelector('.reset');
let count = 0;

function increaseDisplay() {
  count++;
  displayValue.textContent = count;
  if (count > 0) {
    displayValue.style.color = 'green';
  } else if (count === 0) {
    displayValue.style.color = '#222';
  }
}

function decreaseDisplay() {
  count--;
  displayValue.textContent = count;
  if (count < 0) {
    displayValue.style.color = 'red';
  } else if (count === 0) {
    displayValue.style.color = '#222';
  }
}

function resetDisplay() {
  count = 0;
  displayValue.textContent = count;
  count === 0
    ? (displayValue.style.color = '#222')
    : (displayValue.style.color = '#222');
}

increaseBtn.addEventListener('click', increaseDisplay);
decreaseBtn.addEventListener('click', decreaseDisplay);
resetBtn.addEventListener('click', resetDisplay);
