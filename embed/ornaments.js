// The St. Bernard store form (2026 Christmas ornament and the St. Bernard T-shirt, sizes S-XL), on a page of the school
// website (SPRX CMS). The CMS page holds only
//   <div class="sbp" id="sbp-ornaments"><p>Loading the ornament order form… If it doesn't appear, call 256-739-6682.</p></div>
//   <script src="https://munkachy.github.io/sbp/embed/ornaments.js" defer></script>
// and this file draws the form: the ornament (photos front and back), the T-shirt, quantities (shirts per size, so a
// size is always chosen), ship or pick up, the buyer's details, a summary, and the receipt once paid.
//
// Payment: Blackbaud's own secure pop-up takes the card (St. Bernard Preparatory School merchant account, LIVE: real
// charges); this page never sees card numbers. The order goes over HTTPS to the development office's betterBB server
// on the office Mac (br.taile138aa.ts.net), which works out the amount itself (the total shown here is display only),
// captures the payment once, and records it in Raiser's Edge (fund 106, event 9 "Merchandise").
// Code there: munkachy/betterBB reporting/bbreport/store.py; settings: config/store-ornaments-2026.json.
//
// PRICES, SIZES AND SHIPPING live in BOTH places: ITEM and SHIRT below (what the page shows) and the betterBB config
// "items" (what is charged; the form field names qty, tshirt_S ... must match).
// To close online sales: set "open": false in the betterBB config (the form then says to call) and/or remove the snippet.
(function () {
  var ITEM = {
    name: '2026 Christmas Ornament', unit: 'ornament', units: 'ornaments',
    eyebrow: 'St. Bernard Abbey & Preparatory School',
    blurb: 'Our 2026 keepsake ornament shows the grotto and statue of Our Lady in full color, framed in gold-tone filigree beneath the St. Bernard cross. The back reads “Saint Bernard Abbey and Preparatory School, Cullman, Alabama, 2026.” Each ornament comes in a velvet-lined gift box.',
    price: 25, shipping: 9, max: 50,
    photos: [{ src: 'images/ornament-2026-front.webp', alt: 'The 2026 ornament, front: the grotto with a statue of Our Lady under a cross, in a gold arched frame, in its red velvet gift box', label: 'Front' },
             { src: 'images/ornament-2026-back.webp', alt: 'The 2026 ornament, back: navy panel reading Saint Bernard Abbey and Preparatory School, Cullman, Alabama, 2026', label: 'Back' }]
  };
  var SHIRT = {
    key: 'tshirt', name: 'St. Bernard Short Sleeve T', unit: 'T-shirt', units: 'T-shirts', price: 25, max: 20, sizes: ['S', 'M', 'L', 'XL'],
    blurb: 'A soft heather tee with ST. BERNARD in gold collegiate letters and “Cullman 1891 Alabama” across the chest.',
    photo: { src: 'images/st-bernard-tshirt.webp', alt: 'The St. Bernard T-shirt: heather blue-gray, ST. BERNARD in gold block letters, with Cullman 1891 Alabama underneath' }
  };
  var CHECKOUT = 'https://pay.blackbaud.com/scripts/checkout';
  var PAYMENT_CONFIG = 'b133c14b-575e-4808-8098-d5e77cf9b67d';   // Blackbaud: St. Bernard Preparatory School
  var PHONE = '256-739-6682';
  var PICKUP = { where: 'the Administration Building', contact: 'Regina', email: 'rgongre@stbernardprep.com', phone: '(256) 739-6682' };

  var box = document.getElementById('sbp-ornaments');
  if (!box || box.getAttribute('data-ready')) return;
  box.setAttribute('data-ready', '1');
  var API = box.getAttribute('data-api') || 'https://br.taile138aa.ts.net';   // data-api: for testing only
  var BASE = box.getAttribute('data-base') || 'https://munkachy.github.io/sbp/';   // data-base: for testing only

  var C = '#sbp-ornaments';
  var CSS = [
    C + '{--navy:#01253d;--navy2:#0a3654;--gold:#d8b95c;--golddk:#8a6a10;--goldsoft:#f9f0d3;--cream:#fcf9f0;--ink:#10202b;--mute:#566b7a;--line:#d3e0e7;--err:#a3261b;--sans:interstate,"Helvetica Neue",Helvetica,Arial,sans-serif;--disp:gyst-variable,Georgia,serif;display:block;margin:0 0 3rem;color:var(--ink);font-family:var(--sans);font-size:17px;line-height:1.55;text-align:left;container-type:inline-size}',
    C + ' *,' + C + ' *::before,' + C + ' *::after{box-sizing:border-box}',
    C + ' p{margin:0 0 1em;padding:0;font:inherit;color:inherit}',
    C + ' h2,' + C + ' h3{margin:0;padding:0;font-family:var(--disp);font-weight:400;line-height:1.1;color:var(--navy);text-transform:none;letter-spacing:0}',
    C + ' button{margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;min-width:0;min-height:0;box-shadow:none;border-radius:0;text-transform:none;letter-spacing:inherit}',
    C + ' button::before,' + C + ' button::after{content:none}',
    C + ' button:focus-visible,' + C + ' input:focus-visible,' + C + ' label.or-opt:focus-within{outline:3px solid var(--gold);outline-offset:2px}',
    C + ' img{max-width:100%;margin:0;border-radius:0;box-shadow:none}',
    C + ' .sbp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    C + ' .or-eyebrow{display:block;margin:0 0 10px;color:var(--golddk);font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}',
    /* product */
    C + ' .or-top{display:grid;grid-template-columns:1fr;gap:28px;align-items:start;margin:0 0 30px}',
    '@container (min-width:760px){' + C + ' .or-top{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:44px}' + C + ' .or-gal{position:sticky;top:20px}}',
    C + ' .or-stage{position:relative;overflow:hidden;border-radius:20px;background:#5a0f1c;aspect-ratio:900/999;box-shadow:0 26px 50px -30px rgba(1,37,61,.9)}',
    C + ' .or-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s}',
    C + ' .or-stage img.on{opacity:1}',
    C + ' .or-flip{position:absolute;right:14px;bottom:14px;display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;background:rgba(1,37,61,.82);color:#fff;font-size:13.5px;font-weight:600;backdrop-filter:blur(6px)}',
    C + ' .or-flip:hover{background:var(--navy)}',
    C + ' .or-thumbs{display:flex;gap:10px;margin-top:12px}',
    C + ' .or-thumb{width:74px;overflow:hidden;border-radius:10px;border:2px solid transparent;opacity:.65;transition:opacity .15s,border-color .15s}',
    C + ' .or-thumb img{display:block;width:100%;aspect-ratio:1;object-fit:cover}',
    C + ' .or-thumb[aria-pressed="true"]{border-color:var(--gold);opacity:1}',
    C + ' .or-title{font-size:38px;margin:0 0 12px}',
    C + ' .or-price{display:flex;align-items:baseline;gap:10px;margin:0 0 16px}',
    C + ' .or-price b{font-family:var(--disp);font-weight:400;font-size:30px;color:var(--navy)}',
    C + ' .or-price span{color:var(--mute);font-size:15px}',
    C + ' .or-blurb{color:#33485a}',
    C + ' .or-perks{display:grid;gap:8px;margin:18px 0 0;padding:16px 18px;border-radius:14px;background:var(--cream);border:1px solid #efe4c2;font-size:15px}',
    C + ' .or-perks div{display:flex;gap:10px;align-items:flex-start}',
    C + ' .or-perks i{flex:none;width:20px;height:20px;margin-top:2px;border-radius:50%;background:var(--gold);color:var(--navy);font:700 12px/20px var(--sans);text-align:center;font-style:normal}',
    /* form */
    C + ' form{display:grid;gap:22px;margin:0}',
    C + ' form[hidden],' + C + ' [hidden]{display:none!important}',
    C + ' fieldset{margin:0;padding:22px;border:1px solid var(--line);border-radius:16px;background:#fff;min-width:0}',
    C + ' legend{display:flex;align-items:center;gap:10px;padding:0 6px;margin-left:-6px;font-family:var(--disp);font-size:22px;color:var(--navy)}',
    C + ' legend .n{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--navy);color:var(--gold);font:700 14px/1 var(--sans)}',
    C + ' .or-f{display:grid;gap:6px;margin-top:14px;min-width:0}',
    C + ' .or-f label{font-weight:600;font-size:15px;color:var(--navy)}',
    C + ' .or-f small{color:var(--mute);font-size:13.5px}',
    C + ' input[type=text],' + C + ' input[type=email],' + C + ' input[type=tel],' + C + ' input[type=number]{width:100%;min-height:50px;margin:0;padding:11px 14px;border:1.5px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:inherit;font-size:16.5px;box-shadow:none}',
    C + ' input:focus{border-color:var(--navy)}',
    C + ' input.bad{border-color:var(--err);background:#fff7f6}',
    C + ' .or-two{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}',
    C + ' .or-three{display:grid;grid-template-columns:2fr 1fr 1.2fr;gap:0 14px}',
    '@container (max-width:520px){' + C + ' .or-two{grid-template-columns:1fr}' + C + ' .or-three{grid-template-columns:1fr 1fr}' + C + ' .or-three .or-city{grid-column:1/-1}' + C + ' .or-title{font-size:31px}}',
    C + ' .or-qty{display:flex;align-items:center;gap:12px;margin-top:14px}',
    C + ' .or-qty button{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;border:1.5px solid var(--line);background:#fff;color:var(--navy);font-size:24px;font-weight:600;line-height:1}',
    C + ' .or-qty button:hover{border-color:var(--gold)}',
    C + ' .or-qty input{max-width:6rem;text-align:center;font-size:20px;font-weight:600}',
    C + ' .or-item{padding-top:6px}',
    C + ' .or-item+.or-item{margin-top:20px;padding-top:20px;border-top:1px solid var(--line)}',
    C + ' .or-item-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px}',
    C + ' .or-item-h b{color:var(--navy);font-size:17px}',
    C + ' .or-item-h span{color:var(--mute);font-size:14.5px;white-space:nowrap}',
    C + ' .or-item>small{display:block;margin-top:2px;color:var(--mute);font-size:13.5px}',
    C + ' .or-sizes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px}',
    '@container (max-width:520px){' + C + ' .or-sizes{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    C + ' .or-size{display:grid;justify-items:center;gap:8px;padding:12px 8px;border:1.5px solid var(--line);border-radius:14px;transition:border-color .15s,background-color .15s}',
    C + ' .or-size.on{border-color:var(--navy);background:#f5f8fb;box-shadow:inset 0 0 0 1px var(--navy)}',
    C + ' .or-size label{font-family:var(--disp);font-size:22px;line-height:1;color:var(--navy)}',
    C + ' .or-size .or-qty{margin:0;gap:6px}',
    C + ' .or-size .or-qty button{width:36px;height:36px;font-size:19px}',
    C + ' .or-size .or-qty input{width:3.2rem;min-height:40px;padding:6px 4px;font-size:17px}',
    C + ' input[type=number]{-moz-appearance:textfield}',
    C + ' input[type=number]::-webkit-inner-spin-button,' + C + ' input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}',
    /* the T-shirt */
    C + ' .or-shirt{display:grid;grid-template-columns:1fr;gap:22px;align-items:center;margin:0 0 30px;padding:22px;border-radius:20px;background:#fff;border:1px solid var(--line)}',
    '@container (min-width:620px){' + C + ' .or-shirt{grid-template-columns:minmax(0,240px) minmax(0,1fr);gap:30px;padding:24px 30px}}',
    C + ' .or-shirt img{display:block;width:100%;max-width:280px;margin:0 auto}',
    C + ' .or-shirt h3{font-size:28px;margin:0 0 8px}',
    C + ' .or-shirt .or-price{margin:0 0 10px}',
    C + ' .or-shirt .or-price b{font-size:26px}',
    C + ' .or-chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}',
    C + ' .or-chips span{padding:4px 11px;border-radius:999px;border:1px solid var(--line);color:var(--navy);font-size:13.5px;font-weight:600}',
    C + ' .or-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}',
    '@container (max-width:520px){' + C + ' .or-opts{grid-template-columns:1fr}}',
    C + ' label.or-opt{position:relative;display:grid;gap:3px;padding:16px 16px 16px 48px;border:1.5px solid var(--line);border-radius:14px;cursor:pointer;transition:border-color .15s,background-color .15s}',
    C + ' label.or-opt:hover{border-color:var(--gold)}',
    C + ' label.or-opt input{position:absolute;left:16px;top:19px;width:20px;height:20px;margin:0;accent-color:var(--navy)}',
    C + ' label.or-opt b{color:var(--navy);font-size:16.5px}',
    C + ' label.or-opt span{color:var(--mute);font-size:14px}',
    C + ' label.or-opt:has(input:checked){border-color:var(--navy);background:#f5f8fb;box-shadow:inset 0 0 0 1px var(--navy)}',
    /* summary */
    C + ' .or-sum{padding:22px;border-radius:16px;background:var(--navy);color:#fff;box-shadow:0 24px 50px -30px rgba(1,37,61,.9)}',
    C + ' .or-sum h3{color:#fff;font-size:22px;margin:0 0 12px}',
    C + ' .or-line{display:flex;justify-content:space-between;gap:12px;padding:6px 0;color:rgba(252,249,240,.85);font-variant-numeric:tabular-nums}',
    C + ' .or-tot{display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;padding-top:14px;border-top:1px solid rgba(216,185,92,.45)}',
    C + ' .or-tot b{font-family:var(--disp);font-weight:400;font-size:34px;color:var(--gold);font-variant-numeric:tabular-nums}',
    C + ' .or-pay{display:flex;width:100%;justify-content:center;align-items:center;gap:10px;margin-top:18px;padding:16px 20px;border-radius:999px;background:var(--gold);color:var(--navy);font-size:17px;font-weight:700;transition:transform .15s,box-shadow .15s;box-shadow:0 12px 24px -14px rgba(216,185,92,.9)}',
    C + ' .or-pay:hover{transform:translateY(-1px)}',
    C + ' .or-pay[disabled]{opacity:.65;cursor:wait;transform:none}',
    C + ' .or-pay svg{width:18px;height:18px}',
    C + ' .or-fine{margin:14px 0 0;color:rgba(252,249,240,.7);font-size:13px;line-height:1.5}',
    C + ' .or-fine a{color:var(--gold)}',
    C + ' .or-msg{margin:0;padding:12px 16px;border-radius:10px;background:#fff1ef;border:1px solid #f0c5bf;color:var(--err);font-weight:600}',
    C + ' .or-done{display:grid;gap:18px;padding:30px 28px;border-radius:20px;background:#fff;border:1px solid var(--line);border-top:6px solid var(--gold);box-shadow:0 24px 50px -34px rgba(1,37,61,.7)}',
    C + ' .or-done:focus{outline:none}',
    C + ' .or-rc-head{display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px}',
    C + ' .or-rc-head>div:nth-child(2){flex:1 1 220px}',
    C + ' .or-check{display:grid;place-items:center;flex:none;width:56px;height:56px;border-radius:50%;background:var(--navy);color:var(--gold)}',
    C + ' .or-done h2{font-size:32px}',
    C + ' .or-done .or-eyebrow{margin:0 0 6px}',
    C + ' .or-rc-paid{display:grid;justify-items:end}',
    C + ' .or-rc-paid b{font-family:var(--disp);font-weight:400;font-size:34px;color:var(--navy);font-variant-numeric:tabular-nums}',
    C + ' .or-rc-keep{margin:0;padding:12px 16px;border-radius:10px;background:var(--cream);color:#33485a}',
    C + ' .or-rc-cols{display:grid;grid-template-columns:1fr;gap:20px}',
    '@container (min-width:640px){' + C + ' .or-rc-cols{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)}}',
    C + ' .or-rc-lines{display:grid;margin:0}',
    C + ' .or-rc-lines div{display:grid;grid-template-columns:minmax(6.5em,1fr) minmax(0,max-content);gap:16px;padding:10px 0;border-bottom:1px solid var(--line)}',
    C + ' .or-rc-lines dt{margin:0;color:var(--mute);font-weight:400}',
    C + ' .or-rc-lines dd{margin:0;text-align:right;font-weight:600;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}',
    '@container (max-width:520px){' + C + ' .or-rc-paid{justify-items:start;width:100%}}',
    C + ' .or-rc-lines .or-rc-total dt,' + C + ' .or-rc-lines .or-rc-total dd{color:var(--navy);font-weight:700}',
    C + ' .or-rc-ship{align-self:start;padding:16px 18px;border-radius:14px;background:#f5f8fb;border:1px solid var(--line)}',
    C + ' .or-rc-ship p{margin:0;line-height:1.5}',
    C + ' .or-rc-ship .or-rc-contact{margin-top:12px;padding-top:12px;border-top:1px solid var(--line);overflow-wrap:break-word}',
    C + ' .or-done a{color:var(--navy);font-weight:600}',
    C + ' .or-rc-fine{margin:0;color:var(--mute);font-size:13.5px}',
    C + ' .or-rc-actions .or-print{width:auto;margin:0;padding:13px 26px;background:var(--navy);color:#fff;box-shadow:none}',
    '@media print{html.sbp-printing-receipt body *{visibility:hidden!important}html.sbp-printing-receipt ' + C + ' .or-done,html.sbp-printing-receipt ' + C + ' .or-done *{visibility:visible!important}html.sbp-printing-receipt ' + C + ' .or-done{position:absolute;left:0;top:0;width:100%;border:0;box-shadow:none;padding:0}html.sbp-printing-receipt ' + C + ' .or-rc-actions{display:none!important}}'
  ].join('');

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return '$' + n.toFixed(2); }
  function dollars(n) { return n % 1 ? money(n) : '$' + n; }   // $25, $9 in the copy; cents in the summary
  function url(p) { return BASE + p; }
  var lock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  function field(id, label, attrs, hint) {
    return '<div class="or-f"><label for="or-' + id + '">' + label + '</label>' + (hint ? '<small id="or-h-' + id + '">' + hint + '</small>' : '') +
      '<input id="or-' + id + '" name="' + id + '" ' + attrs + (hint ? ' aria-describedby="or-h-' + id + '"' : '') + '></div>';
  }

  function stepper(id, name, max, value, what) {
    return '<div class="or-qty"><button type="button" data-step="-1" data-for="' + id + '" aria-label="One fewer ' + what + '">−</button>' +
      '<input id="or-' + id + '" name="' + name + '" type="number" inputmode="numeric" min="0" max="' + max + '" step="1" value="' + value + '">' +
      '<button type="button" data-step="1" data-for="' + id + '" aria-label="One more ' + what + '">+</button></div>';
  }

  function draw() {
    if (!document.getElementById('sbp-ornaments-css')) { var st = document.createElement('style'); st.id = 'sbp-ornaments-css'; st.textContent = CSS; document.head.appendChild(st); }
    var p = ITEM.photos;
    box.innerHTML =
      '<div class="or-top">' +
        '<div class="or-gal">' +
          '<div class="or-stage">' + p.map(function (ph, i) { return '<img src="' + url(ph.src) + '" alt="' + esc(ph.alt) + '"' + (i ? ' class="" loading="lazy"' : ' class="on"') + '>'; }).join('') +
            '<button type="button" class="or-flip" data-flip>↻ See the back</button></div>' +
          '<div class="or-thumbs">' + p.map(function (ph, i) { return '<button type="button" class="or-thumb" data-i="' + i + '" aria-pressed="' + (!i) + '" aria-label="Show the ' + ph.label.toLowerCase() + '"><img src="' + url(ph.src) + '" alt=""></button>'; }).join('') + '</div>' +
        '</div>' +
        '<div>' +
          '<span class="or-eyebrow">' + esc(ITEM.eyebrow) + '</span>' +
          '<h2 class="or-title">' + esc(ITEM.name) + '</h2>' +
          '<div class="or-price"><b>' + dollars(ITEM.price) + '</b><span>each · plus ' + dollars(ITEM.shipping) + ' flat shipping per order, or free pick-up</span></div>' +
          '<p class="or-blurb">' + esc(ITEM.blurb) + '</p>' +
          '<div class="or-perks"><div><i>✓</i><span>One ' + dollars(ITEM.shipping) + ' shipping charge for the whole order, ornaments and T-shirts together</span></div>' +
            '<div><i>✓</i><span>Every purchase supports St. Bernard Abbey and St. Bernard Prep</span></div>' +
            '<div><i>✓</i><span>Secure payment by Blackbaud. We never see your card number.</span></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="or-shirt"><img src="' + url(SHIRT.photo.src) + '" alt="' + esc(SHIRT.photo.alt) + '" loading="lazy">' +
        '<div><span class="or-eyebrow">Also available</span><h3>' + esc(SHIRT.name) + '</h3>' +
          '<div class="or-price"><b>' + dollars(SHIRT.price) + '</b><span>each · ships with your ornaments for the same flat ' + dollars(ITEM.shipping) + '</span></div>' +
          '<p class="or-blurb" style="margin:0">' + esc(SHIRT.blurb) + '</p>' +
          '<div class="or-chips" aria-label="Sizes">' + SHIRT.sizes.map(function (z) { return '<span>' + z + '</span>'; }).join('') + '</div></div></div>' +
      '<form id="or-form" novalidate>' +
        '<fieldset><legend><span class="n">1</span>Your order</legend>' +
          '<div class="or-item"><div class="or-item-h"><b><label for="or-qty">' + esc(ITEM.name) + '</label></b><span>' + dollars(ITEM.price) + ' each</span></div>' +
          stepper('qty', 'qty', ITEM.max, 1, 'ornaments') + '</div>' +
          '<div class="or-item" role="group" aria-labelledby="or-shirt-h"><div class="or-item-h"><b id="or-shirt-h">' + esc(SHIRT.name) + '</b><span>' + dollars(SHIRT.price) + ' each</span></div>' +
          '<small>Choose how many of each size.</small>' +
          '<div class="or-sizes">' + SHIRT.sizes.map(function (z) {
            return '<div class="or-size"><label for="or-' + SHIRT.key + '_' + z + '">' + z + '<span class="sbp-sr"> size</span></label>' + stepper(SHIRT.key + '_' + z, SHIRT.key + '_' + z, SHIRT.max, 0, 'size ' + z + ' T-shirts') + '</div>';
          }).join('') + '</div></div>' +
          '<div class="or-opts" role="radiogroup" aria-label="Delivery">' +
            '<label class="or-opt"><input type="radio" name="how" value="ship" checked><b>Ship it to me</b><span>' + dollars(ITEM.shipping) + ' flat for the whole order</span></label>' +
            '<label class="or-opt"><input type="radio" name="how" value="pickup"><b>Pick up at St. Bernard</b><span>Free · at the Administration Building</span></label>' +
          '</div>' +
        '</fieldset>' +
        '<fieldset><legend><span class="n">2</span>About you</legend>' +
          '<div class="or-two">' + field('first', 'First name', 'type="text" autocomplete="given-name" required') + field('last', 'Last name', 'type="text" autocomplete="family-name" required') + '</div>' +
          '<div class="or-two">' + field('email', 'Email', 'type="email" autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" required', 'For your receipt and order updates.') +
            field('phone', 'Phone', 'type="tel" autocomplete="tel" inputmode="tel" required', 'In case we have a question about delivery.') + '</div>' +
        '</fieldset>' +
        '<fieldset id="or-ship"><legend><span class="n">3</span>Ship to</legend>' +
          field('address', 'Street address', 'type="text" autocomplete="street-address" placeholder="123 Main St or PO Box 45" pattern="[^@]*[0-9][^@]*" title="Your street address with the house or box number, like 123 Main St or PO Box 45." required') +
          '<div class="or-three">' + '<div class="or-city">' + field('city', 'City', 'type="text" autocomplete="address-level2" required') + '</div>' +
            field('state', 'State', 'type="text" autocomplete="address-level1" maxlength="20" required') +
            field('zip', 'ZIP', 'type="text" autocomplete="postal-code" inputmode="numeric" maxlength="10" pattern="[0-9]{5}(-?[0-9]{4})?" title="A 5-digit ZIP code" required') + '</div>' +
        '</fieldset>' +
        '<p class="or-msg" id="or-msg" role="alert" hidden></p>' +
        '<div class="or-sum"><h3>Order summary</h3>' +
          '<div id="or-l-items"></div>' +
          '<div class="or-line"><span id="or-l-ship"></span><span id="or-l-stot"></span></div>' +
          '<div class="or-tot"><span>Total</span><b id="or-total"></b></div>' +
          '<button class="or-pay" id="or-pay" type="button">' + lock + '<span>Continue to secure payment</span></button>' +
          '<p class="or-fine">Payment is processed securely by Blackbaud for St. Bernard Preparatory School. This is a purchase, not a donation, so it is not tax-deductible. Questions? Call <a href="tel:+1' + PHONE.replace(/\D/g, '') + '">' + PHONE + '</a>.</p>' +
        '</div>' +
      '</form>' +
      '<div class="or-done" id="or-done" role="status" tabindex="-1" hidden>' +
        '<div class="or-rc-head"><div class="or-check"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
          '<div><span class="or-eyebrow">Receipt · Order complete</span><h2>Thank you, <span id="or-r-name"></span>!</h2></div>' +
          '<div class="or-rc-paid"><span class="or-eyebrow">Paid</span><b id="or-r-paid"></b></div></div>' +
        '<p class="or-rc-keep" id="or-r-next"></p>' +
        '<p class="or-rc-keep"><strong>Please save or print this page for your records.</strong> We don’t send an email receipt.</p>' +
        '<div class="or-rc-cols"><dl class="or-rc-lines" id="or-r-lines"></dl><div class="or-rc-ship" id="or-r-ship"></div></div>' +
        '<p class="or-rc-fine">St. Bernard Abbey &amp; St. Bernard Preparatory School · 1600 St. Bernard Drive SE, Cullman, AL 35055 · ' + PHONE + '. This is a purchase, not a donation, so it is not tax-deductible.</p>' +
        '<div class="or-rc-actions"><button type="button" class="or-pay or-print" id="or-r-print">Print or save this receipt</button></div></div>';
    wire();
  }

  function wire() {
    var f = document.getElementById('or-form'), msg = document.getElementById('or-msg'), btn = document.getElementById('or-pay');
    var imgs = box.querySelectorAll('.or-stage img'), thumbs = box.querySelectorAll('.or-thumb'), cur = 0, ref = null, checkout = null;
    function show(i) {
      cur = i;
      Array.prototype.forEach.call(imgs, function (im, k) { im.className = k === i ? 'on' : ''; });
      Array.prototype.forEach.call(thumbs, function (t, k) { t.setAttribute('aria-pressed', String(k === i)); });
      box.querySelector('[data-flip]').textContent = i ? '↻ See the front' : '↻ See the back';
    }
    box.querySelector('[data-flip]').addEventListener('click', function () { show(cur ? 0 : 1); });
    Array.prototype.forEach.call(thumbs, function (t) { t.addEventListener('click', function () { show(+t.getAttribute('data-i')); }); });

    function count(input, max) { var n = parseInt(input.value, 10); return isNaN(n) ? 0 : Math.max(0, Math.min(max, n)); }
    function shirtInputs() { return SHIRT.sizes.map(function (z) { return f[SHIRT.key + '_' + z]; }); }
    function lines() {   // what the summary shows; the server works out the real amount
      var out = [], q = count(f.qty, ITEM.max);
      if (q) out.push({ label: q + ' × ' + (q === 1 ? ITEM.unit : ITEM.units), total: q * ITEM.price });
      SHIRT.sizes.forEach(function (z) {
        var n = count(f[SHIRT.key + '_' + z], SHIRT.max);
        if (n) out.push({ label: n + ' × ' + (n === 1 ? SHIRT.unit : SHIRT.units) + ', size ' + z, total: n * SHIRT.price });
      });
      return out;
    }
    function how() { return f.querySelector('input[name=how]:checked').value; }
    function say(t) { msg.textContent = t || ''; msg.hidden = !t; if (t) msg.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    function update() {
      var ls = lines(), ship = how() === 'ship', s = ship ? ITEM.shipping : 0, sub = 0;
      ls.forEach(function (l) { sub += l.total; });
      document.getElementById('or-l-items').innerHTML = ls.length ? ls.map(function (l) { return '<div class="or-line"><span>' + esc(l.label) + '</span><span>' + money(l.total) + '</span></div>'; }).join('')
        : '<div class="or-line"><span>Nothing chosen yet</span><span>' + money(0) + '</span></div>';
      shirtInputs().forEach(function (i) { i.closest('.or-size').classList.toggle('on', count(i, SHIRT.max) > 0); });
      document.getElementById('or-l-ship').textContent = ship ? 'Shipping (flat)' : 'Pick up at St. Bernard';
      document.getElementById('or-l-stot').textContent = ship ? money(s) : 'Free';
      document.getElementById('or-total').textContent = money(ls.length ? sub + s : 0);
      var shipBox = document.getElementById('or-ship');
      shipBox.hidden = !ship;
      Array.prototype.forEach.call(shipBox.querySelectorAll('input'), function (i) { i.disabled = !ship; });
    }
    Array.prototype.forEach.call(box.querySelectorAll('[data-step]'), function (b) {
      b.addEventListener('click', function () {
        var input = document.getElementById('or-' + b.getAttribute('data-for')), max = +input.max;
        input.value = Math.max(0, Math.min(max, count(input, max) + (+b.getAttribute('data-step')))); update();
      });
    });
    Array.prototype.forEach.call(f.querySelectorAll('input[type=number]'), function (i) {
      i.addEventListener('blur', function () { i.value = count(i, +i.max); update(); });
    });
    f.addEventListener('input', function (e) { if (e.target.classList) e.target.classList.remove('bad'); update(); });
    f.addEventListener('change', update);
    // Bloomin' lesson: people type their email into the address box. Say so as they type.
    f.address.addEventListener('input', function () { if (/@/.test(f.address.value)) f.address.setCustomValidity('Please enter your street address here, not your email.'); else f.address.setCustomValidity(''); });
    update();

    function post(step, data) {
      return fetch(API + '/store/ornaments/' + step, { method: 'POST', body: new URLSearchParams(data) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j._ok = r.ok; return j; }); });
    }
    function offline() { say("We can't take orders online right now. Please try again later, or call " + PHONE + '.'); btn.disabled = false; }
    function loadCheckout(cb) {
      if (typeof window.BlackbaudCheckout === 'function') return cb(true);
      var s = document.createElement('script'); s.src = CHECKOUT;
      s.onload = function () { cb(typeof window.BlackbaudCheckout === 'function'); };
      s.onerror = function () { cb(false); };
      document.head.appendChild(s);
    }
    function setup() {
      if (checkout) return checkout;
      checkout = window.BlackbaudCheckout({ paymentConfigurationId: PAYMENT_CONFIG, workflowMode: 'modal', transactionMode: 'payment', feeOffsetType: 0, primaryColor: '#01253d' });
      checkout.checkoutComplete.subscribe(function (e) {
        var id = e && e.transaction && e.transaction.id;
        if ((e && e.success === false) || !id) { say('The payment did not go through, and your card was not charged. You can try again.'); btn.disabled = false; return; }
        say(''); btn.disabled = true; btn.querySelector('span').textContent = 'Finishing your order…';
        post('complete', { ref: ref, transaction_id: id }).then(function (j) {
          if (!j._ok) { say(j.error || ('Please call ' + PHONE + '.')); btn.disabled = false; return; }
          f.hidden = true;
          receipt(j);
        }, function () { say('We lost the connection while finishing. Please call ' + PHONE + ' so we can confirm your order. Do not pay again.'); });
      });
      if (checkout.canceled) checkout.canceled.subscribe(function () { btn.disabled = false; btn.querySelector('span').textContent = 'Continue to secure payment'; say(''); });
      return checkout;
    }
    function receipt(j) {
      var $ = function (id) { return document.getElementById(id); }, ship = j.how === 'ship';
      var n = 'order';
      $('or-r-name').textContent = (j.name || '').split(' ')[0] || 'friend';
      $('or-r-paid').textContent = money(parseFloat(j.total));
      if (ship) $('or-r-next').textContent = 'We’ll mail your ' + n + ' to the address below.';
      else $('or-r-next').innerHTML = 'Come pick up your ' + esc(n) + ' at <strong>' + esc(PICKUP.where) + '</strong> at St. Bernard. Questions? Contact ' + esc(PICKUP.contact) +
        ' at <a href="mailto:' + PICKUP.email + '">' + PICKUP.email + '</a> or <a href="tel:+1' + PICKUP.phone.replace(/\D/g, '') + '">' + PICKUP.phone + '</a>.';
      var d = j.date ? new Date(j.date + 'T12:00:00') : new Date();
      var rows = [['Order date', d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })], ['Name', j.name], ['Email', j.email]]
        .concat((j.lines || []).map(function (l) { return [l.qty + ' × ' + l.name + (l.size ? ', size ' + l.size : '') + ' at ' + money(parseFloat(l.price)), money(parseFloat(l.total))]; })).concat([
        [ship ? 'Shipping (flat)' : 'Pick up at St. Bernard', ship ? money(parseFloat(j.shipping)) : 'Free'],
        ['Total paid by card', money(parseFloat(j.total))], ['Order code', (j.ref || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 8).toUpperCase()]]);
      $('or-r-lines').innerHTML = rows.map(function (l, i) { return '<div' + (i === rows.length - 2 ? ' class="or-rc-total"' : '') + '><dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1] || '') + '</dd></div>'; }).join('');
      $('or-r-ship').innerHTML = ship && j.ship_to ? '<span class="or-eyebrow">Ship to</span><p>' + j.ship_to.map(esc).join('<br>') + '</p>'
        : '<span class="or-eyebrow">Pick up at</span><p>Administration Building<br>St. Bernard Abbey &amp; Prep<br>1600 St. Bernard Drive SE<br>Cullman, AL 35055</p>' +
          '<p class="or-rc-contact">' + esc(PICKUP.contact) + '<br><a href="mailto:' + PICKUP.email + '">' + PICKUP.email.replace('@', '@<wbr>') + '</a><br>' + PICKUP.phone + '</p>';
      $('or-r-print').onclick = function () { document.documentElement.classList.add('sbp-printing-receipt'); window.print(); setTimeout(function () { document.documentElement.classList.remove('sbp-printing-receipt'); }, 500); };
      var box2 = $('or-done'); box2.hidden = false; box2.focus({ preventScroll: true }); box2.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    btn.addEventListener('click', function () {
      say('');
      var bad = Array.prototype.filter.call(f.querySelectorAll('input:not([disabled])'), function (i) { return !i.checkValidity(); });
      Array.prototype.forEach.call(bad, function (i) { i.classList.add('bad'); });
      if (bad.length) { bad[0].focus(); bad[0].reportValidity(); return; }
      if (!lines().length) { say('Please choose at least one ornament or T-shirt.'); return; }
      var shirts = 0; shirtInputs().forEach(function (i) { shirts += count(i, SHIRT.max); });
      if (shirts > SHIRT.max) { say('Please choose at most ' + SHIRT.max + ' T-shirts, or call ' + PHONE + ' for a larger order.'); return; }
      btn.disabled = true;
      loadCheckout(function (ok) {
        if (!ok) { offline(); return; }
        setup();
        post('start', new FormData(f)).then(function (j) {
          if (!j._ok) { say(j.error || ('Please call ' + PHONE + '.')); btn.disabled = false; return; }
          ref = j.ref;
          checkout.checkoutModal.openPaymentForm({ baseAmount: j.baseAmount, transactionCategory: 'donation' });
        }, offline);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
})();
