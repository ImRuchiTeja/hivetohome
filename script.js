// Minimal interactivity: cart counter and product images injection

(function(){
	const cartCountEl = document.getElementById('cartCount');
	const addBtns = document.querySelectorAll('.add');
	let count = 0;

	// jar SVG used as product thumbnail (class controls sizing)
	const jarSVG = `<svg class="prod-svg" viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
		<defs><linearGradient id="g2" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ffd36b"/><stop offset="1" stop-color="#ffae3b"/></linearGradient></defs>
		<g transform="translate(10,8)">
			<path d="M60 30 C80 10 120 10 140 30 L140 160 C140 200 100 230 80 230 C60 230 20 200 20 160 Z" fill="url(#g2)" stroke="#c77a00" stroke-width="3"/>
			<rect x="30" y="8" width="120" height="22" rx="8" fill="#c99b67" stroke="#8a5b2a" />
			<path d="M140 45 C150 60 150 90 130 110" stroke="#ffbf5a" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.9"/>
		</g>
	</svg>`;


	// respect reduced motion
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// click handlers for adding to cart
	addBtns.forEach(btn=>{
		btn.addEventListener('click', function(){
			count++;
			if (cartCountEl) cartCountEl.textContent = count;

			// quick button feedback
			const orig = btn.textContent;
			btn.textContent = 'ADDED ✓';
			btn.disabled = true;
			setTimeout(()=>{ btn.textContent = orig; btn.disabled = false; }, 900);

			// small visual bump on cart unless reduced motion preferred
			if (!prefersReduced && cartCountEl && cartCountEl.animate){
				cartCountEl.animate([{transform:'scale(1)'},{transform:'scale(1.3)'},{transform:'scale(1)'}], {duration:260});
			}
		});
	});

	// NAV TOGGLE: simple accessible mobile menu
	const navToggle = document.getElementById('navToggle');
	const mainNav = document.getElementById('mainNav');
	if (navToggle && mainNav) {
		navToggle.addEventListener('click', () => {
			const isOpen = mainNav.classList.toggle('open');
			navToggle.setAttribute('aria-expanded', String(isOpen));
			// move focus into nav when opened for keyboard users
			if (isOpen) {
				const firstLink = mainNav.querySelector('a');
				if (firstLink) firstLink.focus();
			}
		});
		// close nav when a link is clicked (mobile)
		mainNav.addEventListener('click', (e) => {
			if (e.target.tagName === 'A' && mainNav.classList.contains('open')) {
				mainNav.classList.remove('open');
				navToggle.setAttribute('aria-expanded', 'false');
			}
		});
	}

	// CART BUTTON summary (keeps simple demo behavior)
	const cartBtn = document.getElementById('cartBtn');
	if (cartBtn){
		cartBtn.addEventListener('click', ()=>{
			alert('Cart contains ' + count + ' item(s).');
		});
	}


	// Image Carousel Functionality
	 const carousel = document.querySelector('.carousel');
    const track = document.querySelector('.carousel-images');
    const images = Array.from(document.querySelectorAll('.carousel-images img'));
    const dotsContainer = document.querySelector('.dots');
    const btnPrev = document.querySelector('.arrow.left');
    const btnNext = document.querySelector('.arrow.right');

    let index = 0;
    const intervalTime = 3000; // ms
    let autoSlide;

    // Build dots dynamically
    images.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'button');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => {
        index = i;
        update();
        resetAuto();
      });
      dotsContainer.appendChild(dot);
    });
    const dots = Array.from(document.querySelectorAll('.dot'));

    function update() {
      track.style.transform = `translateX(${-index * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[index].classList.add('active');
    }

    function next() {
      index = (index + 1) < images.length ? index + 1 : 0;
      update();
    }

    function prev() {
      index = (index - 1) >= 0 ? index - 1 : images.length - 1;
      update();
    }

    function startAuto() {
      autoSlide = setInterval(next, intervalTime);
    }

    function resetAuto() {
      clearInterval(autoSlide);
      startAuto();
    }

    // Arrow controls
    btnNext.addEventListener('click', () => { next(); resetAuto(); });
    btnPrev.addEventListener('click', () => { prev(); resetAuto(); });

    // Keyboard support
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { next(); resetAuto(); }
      if (e.key === 'ArrowLeft')  { prev(); resetAuto(); }
    });
    // Make carousel focusable for keyboard users
    carousel.setAttribute('tabindex', '0');

    // Optional: pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(autoSlide));
    carousel.addEventListener('mouseleave', () => startAuto());

    // Init
    update();
    startAuto();




	// --- Inject "Types of Honey" banners into .type-card placeholders (reworked) ---
	(function populateTypes(){
		const cards = Array.from(document.querySelectorAll('.types .type-card'));
		if (!cards.length) return;

		const types = [
			{
				name: 'SUNFLOWER HONEY',
				bg: '#f9e08a',
				pos: 'right',
				icon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="#b77e1f" stroke-width="1.8"><circle cx="60" cy="60" r="12" fill="#ffd66a" stroke="none"/><path d="M60 10 L70 40 L100 30 L75 55 L105 60 L75 75 L95 100 L60 80 L25 100 L45 75 L15 60 L45 55 L20 30 L50 40 Z"/></g></svg>`
			},
			{
				name: 'TULASI HONEY',
				bg: '#dff3d9',
				pos: 'right',
				icon: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="#6b8b59" stroke-width="1.6"><path d="M18 54c18-24 40-28 56-12 12 12 20 18 34 8"/><path d="M92 16c-8 8-14 12-8 24"/></g></svg>`
			},
			{
				name: 'AJWAIN HONEY',
				bg: '#e6c9ad',
				pos: 'both',
				icon: `<svg viewBox="0 0 60 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="#9a7a5a" stroke-width="1.2"><ellipse cx="12" cy="10" rx="4" ry="2"/><ellipse cx="30" cy="10" rx="4" ry="2"/><ellipse cx="48" cy="10" rx="4" ry="2"/></g></svg>`
			},
			{
				name: 'MULTIFLORAL HONEY',
				bg: 'linear-gradient(90deg,#fff6e8,#fff9f3)',
				pos: 'pattern',
				icon: `<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="#f1c58b" opacity="0.9"><circle cx="10" cy="8" r="3"/><circle cx="40" cy="30" r="3"/><circle cx="80" cy="10" r="3"/><circle cx="110" cy="28" r="3"/></g></svg>`
			}
		];

		cards.forEach((card, i) => {
			const t = types[i] || types[0];
			// clear card
			card.innerHTML = '';
			card.classList.add('type-card--filled');

			// create banner container
			const banner = document.createElement('div');
			banner.className = 'type-banner';
			banner.style.background = t.bg;

			// centered label
			const label = document.createElement('div');
			label.className = 'type-label';
			label.textContent = t.name;
			banner.appendChild(label);

			// decorative ornaments (position according to pos)
			if (t.pos === 'right' || t.pos === 'left') {
				const ornament = document.createElement('div');
				ornament.className = `type-ornament type-ornament--${t.pos}`;
				ornament.innerHTML = t.icon;
				banner.appendChild(ornament);
			} else if (t.pos === 'both') {
				const left = document.createElement('div');
				left.className = 'type-ornament type-ornament--left';
				left.innerHTML = t.icon;
				const right = document.createElement('div');
				right.className = 'type-ornament type-ornament--right';
				right.innerHTML = t.icon;
				banner.appendChild(left);
				banner.appendChild(right);
			} else if (t.pos === 'pattern') {
				const pattern = document.createElement('div');
				pattern.className = 'type-pattern';
				pattern.innerHTML = t.icon;
				banner.appendChild(pattern);
			}

			// insert small top/bottom gutters to match spacing in the design
			const wrapper = document.createElement('div');
			wrapper.className = 'type-wrapper';
			wrapper.appendChild(banner);

			card.appendChild(wrapper);

			// accessibility
			card.setAttribute('role', 'group');
			card.setAttribute('aria-label', t.name);
		});
	})();

})();
