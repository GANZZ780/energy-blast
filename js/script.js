
            // Mobile menu
            const menuBtn = document.getElementById('menuBtn');
            const mobileMenu = document.getElementById('mobileMenu');
            if (menuBtn) { menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden')); }

            // Active nav on scroll
            const sections = ['home', 'about', 'projects', 'services', 'blog', 'contact'].map(id => document.getElementById(id));
            const links = [...document.querySelectorAll('.navlink')];
            const io = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  links.forEach(a => a.classList.remove('text-white'));
                  const current = links.find(a => a.getAttribute('href') === `#${entry.target.id}`);
                  if (current) { current.classList.add('text-white'); }
                }
              })
            }, { threshold: .6 });
            sections.forEach(s => s && io.observe(s));

            // Count up
            const counters = document.querySelectorAll('.count');
            const io2 = new IntersectionObserver((entries) => {
              entries.forEach(e => {
                if (e.isIntersecting) {
                  const el = e.target; const max = +el.dataset.count; let n = 0; const step = Math.ceil(max / 60);
                  const tick = () => { n = Math.min(n + step, max); el.textContent = n; if (n < max) requestAnimationFrame(tick) };
                  tick(); io2.unobserve(el);
                }
              })
            }, { threshold: .8 });
            counters.forEach(c => io2.observe(c));

            // Copy email
            const copyBtn = document.getElementById('copyEmail');
            const toast = document.getElementById('copyToast');
            copyBtn?.addEventListener('click', async () => {
              try { await navigator.clipboard.writeText(copyBtn.textContent.trim()); toast.classList.remove('hidden'); setTimeout(() => toast.classList.add('hidden'), 1500); } catch (err) { alert('Gagal menyalin email'); }
            });

            // Fake form submit
            const form = document.getElementById('contactForm');
            const note = document.getElementById('formNote');
            form?.addEventListener('submit', (e) => { e.preventDefault(); note.classList.remove('hidden'); form.reset(); });

            // Year
            document.getElementById('year').textContent = new Date().getFullYear();

            // Hero entrance (optional if GSAP loaded)
            window.addEventListener('load', () => {
              if (window.gsap) {
                gsap.from('#home h1', { y: 20, opacity: 0, duration: .8, ease: 'power2' });
                gsap.from('#home p', { y: 20, opacity: 0, duration: .8, delay: .15 });
                gsap.from('#home .btn', { y: 20, opacity: 0, duration: .8, delay: .3, stagger: .06 });
              }
            });
         