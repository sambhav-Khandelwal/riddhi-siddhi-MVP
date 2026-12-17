'use strict';

const products = [
  [6, 'Lal Shahi Gajak', 'gajak', 'Sesame squares with jaggery, almond and pistachio.', '#f7d9d3'],
  [2, 'Biscuit Gajak', 'gajak', 'Biscuit-style sesame and jaggery gajak.', '#f8dce4'],
  [3, 'Gajak Roll', 'gajak', 'Rolled gajak with sesame, jaggery and cardamom.', '#e0efdf'],
  [13, 'Diamond Chikki', 'chikki', 'Diamond-cut pieces from the chikki range.', '#f8e4cf'],
  [19, 'Gud Rewari', 'rewari', 'Sesame rewari made with jaggery.', '#f2dfd8'],
  [4, 'Pista Badam Gajak', 'gajak', 'Biscuit-style gajak with pistachio and almond.', '#faf0ce'],
  [23, 'Til Gudd Laddu', 'other', 'Round sesame and jaggery laddus.', '#f7dfcf'],
  [16, 'Punjabi Chikki', 'chikki', 'Peanut chikki pictured in 200 g and 400 g packs.', '#f3dce9', '200 g or 400 g'],
  [5, 'Murli Gajak', 'gajak', 'An elongated gajak from the catalogue.', '#f2d8e8'],
  [7, 'Til Sakri', 'gajak', 'Thin sesame squares.', '#fae3d0'],
  [8, 'Pineapple Gajak', 'gajak', 'Pineapple-flavoured gajak.', '#faecbf'],
  [9, 'Strawberry Gajak', 'gajak', 'Strawberry-flavoured gajak.', '#f7ded7'],
  [10, 'Til Barfi', 'gajak', 'Sesame barfi cut into squares.', '#d9ecf7'],
  [11, 'Dry Fruit Gajak (Gud)', 'gajak', 'Jaggery gajak with dry fruit.', '#edf0cf'],
  [12, 'Lovely Chikki', 'chikki', 'A nutty chikki from the catalogue.', '#f8dce4'],
  [14, 'Star Chikki', 'chikki', 'Chikki cut into rectangular pieces.', '#dceff0'],
  [15, 'Royal Chakki', 'chikki', 'A round chikki from the catalogue.', '#fae9c4'],
  [17, 'Punjabi Chikki (Yellow Box)', 'chikki', 'Peanut chikki in the yellow Riddhi Siddhi box.', '#faf0ce'],
  [18, 'Punjabi Chikki (Red Box)', 'chikki', 'Peanut chikki in the red Riddhi Siddhi box.', '#f7d9d3'],
  [20, 'Shakkar Rewari', 'rewari', 'Light-coloured shakkar rewari.', '#daede7'],
  [21, 'Strawberry Rewari', 'rewari', 'Strawberry-flavoured rewari.', '#e8e2f4'],
  [22, 'Chocolate Rewari', 'rewari', 'Chocolate-flavoured rewari with sesame.', '#dbeee4'],
  [24, 'Pista Ilaichi Til Papdi', 'other', 'Thin sesame papdi with pistachio and cardamom.', '#f7edbf'],
  [25, 'Til Papdi', 'other', 'Thin, round sesame papdi.', '#f6d9d3'],
  [26, 'Pista Chikki', 'chikki', 'A pistachio chikki from the catalogue.', '#e7efd4'],
  [27, 'Shakkar Roll Gajak', 'gajak', 'A shakkar gajak shaped into rolls.', '#f5efc9'],
  [28, 'Shakkar Biscuit Gajak', 'gajak', 'Shakkar gajak in a biscuit-style cut.', '#f9e2cb'],
  [29, 'Dry Fruit Gajak (Sugar)', 'gajak', 'Dry fruit gajak from the sugar range.', '#efdec9'],
  [30, 'Sugar Free Gajak Range', 'gajak', 'The catalogue lists roll, biscuit and dry fruit options. Ask the team for the current pack label.', '#f8d9e9', 'Roll, biscuit or dry fruit'],
  [31, 'Flavoured Dry Fruit Gajak', 'gajak', 'The catalogue lists strawberry, orange, mango and chocolate.', '#e8dff4', 'Strawberry, orange, mango or chocolate']
].map(([id, name, category, description, colour, preference]) => ({id, name, category, description, colour, preference}));

const categories = {gajak: 'Gajak', chikki: 'Chikki', rewari: 'Rewari', other: 'Laddu & til papdi'};
const phone = '918560880775';
const email = 'ridhisidhigajak10@gmail.com';
const storageKey = 'riddhi-siddhi-enquiry-v1';
const pageSize = 8;
const byId = (id) => document.getElementById(id);
const productImage = (id) => 'assets/product-' + String(id).padStart(2, '0') + '.jpg';
const getProduct = (id) => products.find((product) => product.id === id);
const search = byId('search');
const grid = byId('product-grid');
const filters = byId('filters');
const showMore = byId('show-more');
const productDialog = byId('product-dialog');
const bagDialog = byId('bag-dialog');
const giftDialog = byId('gift-dialog');
const productForm = byId('product-form');
const bagForm = byId('bag-form');
const giftForm = byId('gift-form');
let category = 'all';
let visibleCount = pageSize;
let activeProduct;
let notificationTimer;
let bag = readBag();

function readBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved.filter((item) =>
      item && getProduct(item.id) && Number.isInteger(item.quantity)
      && item.quantity >= 1 && item.quantity <= 999
      && typeof item.pack === 'string' && item.pack.length <= 50
    ) : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(bag));
  } catch {
    // The enquiry still works in memory if storage is unavailable.
  }
  byId('bag-count').textContent = bag.length;
}

function createCard(product) {
  const card = document.createElement('article');
  card.className = 'product';
  card.innerHTML = '<button class="product-image" type="button"><img alt="" width="220" height="220" loading="lazy"></button><div class="product-info"><p class="product-category"></p><h3></h3><p class="product-description"></p><button class="text-link" type="button">View details <span aria-hidden="true">→</span></button></div>';
  const imageButton = card.querySelector('.product-image');
  imageButton.style.backgroundColor = product.colour;
  imageButton.querySelector('img').src = productImage(product.id);
  card.querySelector('.product-category').textContent = categories[product.category];
  card.querySelector('h3').textContent = product.name;
  card.querySelector('.product-description').textContent = product.description;
  for (const button of card.querySelectorAll('button')) {
    button.setAttribute('aria-label', 'View ' + product.name);
    button.addEventListener('click', () => openProduct(product));
  }
  return card;
}

function renderProducts(append = false) {
  const query = search.value.trim().toLowerCase();
  const matches = products.filter((product) => {
    const text = [product.name, product.description, categories[product.category]].join(' ').toLowerCase();
    return (category === 'all' || product.category === category)
      && query.split(/\s+/).every((word) => text.includes(word));
  });
  const start = append ? grid.children.length : 0;
  if (!append) grid.replaceChildren();
  for (const product of matches.slice(start, visibleCount)) grid.append(createCard(product));
  if (matches.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No sweets match that search. Try another name or category.';
    grid.append(empty);
  }
  showMore.hidden = matches.length <= visibleCount;
  byId('results-status').textContent = 'Showing ' + Math.min(visibleCount, matches.length) + ' of ' + matches.length + ' products.';
  if (append) grid.children[start]?.querySelector('button')?.focus();
}

function setCategory(value) {
  category = value;
  visibleCount = pageSize;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === value));
  }
  renderProducts();
}

function openProduct(product) {
  activeProduct = product;
  productForm.reset();
  productForm.elements.namedItem('pack').placeholder = product.preference || 'Optional';
  byId('product-name').textContent = product.name;
  byId('product-description').textContent = product.description;
  byId('detail-media').style.backgroundColor = product.colour;
  const image = byId('detail-image');
  image.src = productImage(product.id);
  image.alt = product.name;
  productDialog.showModal();
}

function notify(message) {
  const notification = byId('notification');
  notification.textContent = message;
  notification.hidden = false;
  clearTimeout(notificationTimer);
  notificationTimer = setTimeout(() => { notification.hidden = true; }, 3500);
}

function renderBag() {
  const items = byId('bag-items');
  items.replaceChildren();
  bagForm.hidden = bag.length === 0;
  if (!bag.length) {
    items.textContent = 'Your list is empty. Browse the collection and add a sweet to get started.';
    return;
  }
  bag.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'bag-item';
    row.innerHTML = '<p><strong></strong><br><span></span></p><label>Qty<input type="number" min="1" max="999" required></label><button type="button" class="text-link">Remove</button>';
    const name = getProduct(item.id).name;
    row.querySelector('strong').textContent = name;
    row.querySelector('span').textContent = item.pack || 'Ask about pack sizes';
    const quantity = row.querySelector('input');
    quantity.value = item.quantity;
    quantity.setAttribute('aria-label', 'Quantity for ' + name);
    quantity.addEventListener('change', () => {
      if (quantity.checkValidity()) {
        item.quantity = quantity.valueAsNumber;
        saveBag();
      } else {
        quantity.value = item.quantity;
      }
    });
    const remove = row.querySelector('button');
    remove.setAttribute('aria-label', 'Remove ' + name);
    remove.addEventListener('click', () => {
      bag.splice(index, 1);
      saveBag();
      renderBag();
      (items.querySelectorAll('button')[index] || items.querySelector('button') || bagDialog.querySelector('[data-close]')).focus();
    });
    items.append(row);
  });
}

function openDraft(subject, message, method) {
  if (method === 'email') {
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
    return;
  }
  window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) setCategory(button.dataset.filter);
});

document.querySelectorAll('[data-category-link]').forEach((link) => {
  link.addEventListener('click', () => {
    search.value = '';
    setCategory(link.dataset.categoryLink);
  });
});

search.addEventListener('input', () => {
  visibleCount = pageSize;
  renderProducts();
});

showMore.addEventListener('click', () => {
  visibleCount += pageSize;
  renderProducts(true);
});

productForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(productForm);
  const pack = form.get('pack').trim();
  const quantity = Number(form.get('quantity'));
  const existing = bag.find((item) => item.id === activeProduct.id && item.pack.toLowerCase() === pack.toLowerCase());
  if (existing && existing.quantity + quantity > 999) {
    productForm.elements.namedItem('quantity').setCustomValidity('The combined quantity must be 999 or lower.');
    productForm.reportValidity();
    return;
  }
  if (existing) existing.quantity += quantity;
  else bag.push({id: activeProduct.id, pack, quantity});
  saveBag();
  productDialog.close();
  notify(activeProduct.name + ' added to your enquiry.');
});

const productQuantity = productForm.elements.namedItem('quantity');
productQuantity.addEventListener('input', () => productQuantity.setCustomValidity(''));
productForm.elements.namedItem('pack').addEventListener('input', () => productQuantity.setCustomValidity(''));
productDialog.addEventListener('close', () => productQuantity.setCustomValidity(''));

byId('open-bag').addEventListener('click', () => {
  renderBag();
  bagDialog.showModal();
});
byId('open-gift').addEventListener('click', () => giftDialog.showModal());

bagForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const pin = new FormData(bagForm).get('pin');
  const lines = bag.map((item) => '- ' + getProduct(item.id).name + ' × ' + item.quantity + (item.pack ? ' (' + item.pack + ')' : ''));
  const message = ['Hello Riddhi Siddhi Gajak, please share current prices, pack sizes and availability for:', '', ...lines];
  if (pin) message.push('', 'Delivery PIN code: ' + pin);
  openDraft('Product enquiry', message.join('\n'), event.submitter?.value);
});

giftForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(giftForm);
  const message = ['Hello Riddhi Siddhi Gajak, I would like a quote for a gifting or bulk order.', '', 'Occasion: ' + form.get('occasion'), 'Approximate boxes: ' + form.get('boxes')];
  if (form.get('date')) message.push('Needed by: ' + form.get('date'));
  if (form.get('pin')) message.push('Delivery PIN code: ' + form.get('pin'));
  if (form.get('notes').trim()) message.push('Preferences: ' + form.get('notes').trim());
  openDraft('Gifting enquiry', message.join('\n'), event.submitter?.value);
});

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = byId('navigation-links');
function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

byId('bag-count').textContent = bag.length;
renderProducts();

