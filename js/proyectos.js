document.addEventListener('DOMContentLoaded', () => {
	const gap = 20;

	document.querySelectorAll('#work a').forEach(link => {
		const info = link.querySelector('.info');

		const place = (x, y) => {
			const titles = link.parentElement.querySelectorAll('.title');
			const right = titles[titles.length - 1].getBoundingClientRect().right;
			const maxX = document.documentElement.clientWidth - info.offsetWidth - gap;
			const maxY = document.documentElement.clientHeight - info.offsetHeight - gap;
			const left = Math.max(x, right) + gap;
			const top = y - info.offsetHeight / 2;
			info.style.setProperty('--x', Math.max(0, Math.min(left, maxX)) + 'px');
			info.style.setProperty('--y', Math.max(0, Math.min(top, maxY)) + 'px');
		};

		link.addEventListener('mouseenter', e => place(e.clientX, e.clientY));
		link.addEventListener('mousemove', e => place(e.clientX, e.clientY));
		link.addEventListener('focus', () => {
			if (!link.matches(':focus-visible')) return;
			const r = link.getBoundingClientRect();
			place(r.left, r.top + r.height / 2);
		});
	});
});
