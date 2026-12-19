import { PREP_TIME } from './js/menu';
const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}

function addOrderRow(drink) {
  const newItem = document.createElement('li');
  newItem.classList.add('row-pending');
  newItem.textContent = `⏳ ${drink} · у роботі…`;
  orderLog.append(newItem);
  return newItem;
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const drinkName = data.get('drink');
  const state = data.get('state');

  const delay = PREP_TIME[drinkName];
  const shouldResolve = state === 'fulfilled';
  const row = addOrderRow(drinkName);

  makeOrder(delay, shouldResolve)
    .then(delay => {
      row.classList.add('row-ok');
      row.textContent = `✅ ${drinkName} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.classList.add('row-err');
      row.textContent = `❌ ${drinkName} · скасовано · ${delay} ms`;
    })
    .finally(() => {
      const time = new Date().toLocaleTimeString('uk-UA');
      row.textContent += ` · ${time} `;
    });
});
