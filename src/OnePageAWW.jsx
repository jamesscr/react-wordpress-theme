import React, { useEffect, useMemo, useRef, useState } from "react";

const sections = [
	{ id: "home", label: "Accueil" },
	{ id: "about", label: "Qui sommes‑nous" },
	{ id: "volunteer", label: "Bénévolat" },
	{ id: "testimonials", label: "Témoignages" },
	{ id: "contact", label: "Contact" },
];

function useDarkMode() {
	const [enabled, setEnabled] = useState(false);
	useEffect(() => {
		const stored = localStorage.getItem("prefers-dark");
		const sys =
			window.matchMedia &&
			window.matchMedia("(prefers-color-scheme: dark)").matches;
		setEnabled(stored ? stored === "true" : sys);
	}, []);
	useEffect(() => {
		const root = document.documentElement;
		if (enabled) root.classList.add("dark");
		else root.classList.remove("dark");
		localStorage.setItem("prefers-dark", String(enabled));
	}, [enabled]);
	return { enabled, setEnabled };
}

function useActiveSection(ids) {
	const [active, setActive] = useState(ids[0]);
	useEffect(() => {
		const observers = [];
		ids.forEach((id) => {
			const el = document.getElementById(id);
			if (!el) return;
			const obs = new IntersectionObserver(
				(entries) => {
					entries.forEach((e) => {
						if (e.isIntersecting) setActive(id);
					});
				},
				{ rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
			);
			obs.observe(el);
			observers.push(obs);
		});
		return () => observers.forEach((o) => o.disconnect());
	}, [ids]);
	return active;
}

function Nav({ onToggleTheme, dark, active }) {
	const [open, setOpen] = useState(false);
	useEffect(() => {
		const onEsc = (e) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onEsc);
		return () => window.removeEventListener("keydown", onEsc);
	}, []);
	return (
		<header className='fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-900/60 border-b border-black/5 dark:border-white/5'>
			<nav className='mx-auto max-w-6xl px-4'>
				<div className='flex items-center justify-between h-16 mt-6'>
					<a
						href='#home'
						className='font-bold tracking-tight text-xl text-neutral-900 dark:text-white'
					>
						React-Wordpress
					</a>
					<div className='flex items-center gap-2'>
						<button
							onClick={() => setOpen((v) => !v)}
							className='md:hidden p-2 rounded-xl border border-black/10 dark:border-white/10'
							aria-label='Open menu'
						>
							<svg width='22' height='22' viewBox='0 0 24 24' fill='none'>
								<path
									d='M4 6h16M4 12h16M4 18h16'
									stroke='currentColor'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
						</button>
						<button
							onClick={onToggleTheme}
							className='p-2 rounded-xl border border-black/10 dark:border-white/10'
							aria-label='Basculer le thème'
						>
							{dark ? (
								<svg width='20' height='20' viewBox='0 0 24 24' fill='none'>
									<path
										d='M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79Z'
										stroke='currentColor'
										strokeWidth='2'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
								</svg>
							) : (
								<svg width='20' height='20' viewBox='0 0 24 24' fill='none'>
									<circle
										cx='12'
										cy='12'
										r='5'
										stroke='currentColor'
										strokeWidth='2'
									/>
									<path
										d='M12 1v3m0 16v3M4.22 4.22l2.12 2.12m11.32 11.32 2.12 2.12M1 12h3m16 0h3M4.22 19.78l2.12-2.12m11.32-11.32 2.12-2.12'
										stroke='currentColor'
										strokeWidth='2'
									/>
								</svg>
							)}
						</button>
					</div>
				</div>
				<div className='hidden md:flex gap-6 pb-3'>
					{sections.map((s) => (
						<a
							key={s.id}
							href={`#${s.id}`}
							className={`px-2 py-1 rounded-lg transition-colors text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10 ${
								active === s.id
									? "text-emerald-600 dark:text-emerald-400"
									: "text-neutral-700 dark:text-neutral-200"
							}`}
						>
							{s.label}
						</a>
					))}
				</div>
				{open && (
					<div className='md:hidden border-t border-black/5 dark:border-white/5 py-2'>
						{sections.map((s) => (
							<a
								key={s.id}
								href={`#${s.id}`}
								onClick={() => setOpen(false)}
								className={`block px-2 py-2 rounded-lg text-sm hover:bg-black/5 dark:hover:bg-white/10 ${
									active === s.id
										? "text-emerald-600 dark:text-emerald-400"
										: "text-neutral-700 dark:text-neutral-200"
								}`}
							>
								{s.label}
							</a>
						))}
					</div>
				)}
			</nav>
		</header>
	);
}

function Section({ id, className = "", children }) {
	return (
		<section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
			{children}
		</section>
	);
}

function Hero({ heroVariant = "modern", heroImage }) {
	return (
		<div className='relative overflow-hidden'>
			<div className='absolute -z-10 inset-0 bg-gradient-to-b from-emerald-200/40 to-transparent dark:from-emerald-400/10' />
			<div className='mx-auto max-w-6xl px-4 text-center'>
				<h1 className='text-3xl md:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white'>
					Ateliers, entraide & impact
				</h1>
				<p className='mt-4 text-neutral-700 dark:text-neutral-300 max-w-2xl mx-auto'>
					react-wordpress : une communauté qui apprend, partage et s’élève
					ensemble.
				</p>
				<div className='mt-8 flex items-center justify-center gap-4'>
					<a
						href='#volunteer'
						className='px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow hover:shadow-md transition'
					>
						Rejoindre comme bénévole
					</a>
					<a
						href='#about'
						className='px-5 py-3 rounded-2xl border border-black/10 dark:border-white/15 text-neutral-900 dark:text-white'
					>
						En savoir plus
					</a>
				</div>
			</div>
		</div>
	);
}

function About() {
	const items = [
		{
			title: "Mission",
			desc: "Favoriser l’autonomie, la confiance et le leadership des femmes à travers des ateliers concrets.",
		},
		{
			title: "Vision",
			desc: "Un réseau solidaire où chaque voix est entendue et valorisée.",
		},
		{
			title: "Valeurs",
			desc: "Respect, partage, excellence, inclusion et impact durable.",
		},
	];
	return (
		<div className='mx-auto max-w-6xl px-4'>
			<div className='grid md:grid-cols-2 gap-10 items-center'>
				<div>
					<h2 className='text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white'>
						Qui sommes‑nous
					</h2>
					<p className='mt-4 text-neutral-700 dark:text-neutral-300'>
						Nous organisons des ateliers pratiques et des rencontres pour
						développer des compétences clés (tech, entrepreneuriat, bien‑être)
						dans une ambiance inclusive et bienveillante.
					</p>
				</div>
				<ul className='grid sm:grid-cols-3 gap-4'>
					{items.map((it) => (
						<li
							key={it.title}
							className='rounded-2xl border border-black/10 dark:border-white/10 p-4'
						>
							<h3 className='font-semibold text-neutral-900 dark:text-white'>
								{it.title}
							</h3>
							<p className='text-sm mt-1 text-neutral-700 dark:text-neutral-300'>
								{it.desc}
							</p>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

function Volunteer() {
	const perks = [
		"Apprendre en faisant",
		"Réseau & mentorat",
		"Impact communautaire",
		"Expérience valorisable",
	];
	return (
		<div className='mx-auto max-w-6xl px-4'>
			<div className='grid md:grid-cols-2 gap-8 items-start'>
				<div>
					<h2 className='text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white'>
						Devenir bénévole
					</h2>
					<p className='mt-4 text-neutral-700 dark:text-neutral-300'>
						Participe à l’organisation, à l’animation ou au support des
						ateliers. Aucune expérience n’est requise — seulement l’envie de
						contribuer.
					</p>
					<ul className='mt-6 grid sm:grid-cols-2 gap-3'>
						{perks.map((p) => (
							<li
								key={p}
								className='flex items-center gap-2 text-neutral-800 dark:text-neutral-200'
							>
								<span className='inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500/50'>
									✓
								</span>
								<span className='text-sm'>{p}</span>
							</li>
						))}
					</ul>
					<a
						href='#contact'
						className='inline-block mt-6 px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow hover:shadow-md transition'
					>
						Je m’inscris
					</a>
				</div>
				<form className='rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-white/50 dark:bg-white/5 backdrop-blur'>
					<label className='block text-sm font-medium text-neutral-800 dark:text-neutral-200'>
						Nom
					</label>
					<input
						className='mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900 px-3 py-2'
						placeholder='Votre nom'
					/>
					<label className='block text-sm font-medium text-neutral-800 dark:text-neutral-200 mt-4'>
						Email
					</label>
					<input
						type='email'
						className='mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900 px-3 py-2'
						placeholder='vous@exemple.com'
					/>
					<label className='block text-sm font-medium text-neutral-800 dark:text-neutral-200 mt-4'>
						Message
					</label>
					<textarea
						className='mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900 px-3 py-2'
						rows={4}
						placeholder='Parlez‑nous de vous'
					/>
					<button
						type='button'
						className='mt-5 w-full px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold'
					>
						Envoyer
					</button>
					<p className='text-xs mt-2 text-neutral-500'>
						(Connecte ça à ton backend/WordPress form handler)
					</p>
				</form>
			</div>
		</div>
	);
}

function Testimonials() {
	const data = [
		{
			name: "Angélique",
			role: "Bénévole",
			quote:
				"Une expérience qui m’a permis de grandir et de tisser des liens forts.",
		},
		{
			name: "Mariam",
			role: "Participante",
			quote:
				"Des ateliers concrets, une atmosphère bienveillante et motivante !",
		},
		{
			name: "Nadia",
			role: "Mentore",
			quote:
				"J’ai adoré accompagner des femmes talentueuses dans leurs projets.",
		},
	];
	const [idx, setIdx] = React.useState(0);
	const next = () => setIdx((i) => (i + 1) % data.length);
	const prev = () => setIdx((i) => (i - 1 + data.length) % data.length);
	return (
		<div className='mx-auto max-w-5xl px-4'>
			<div className='relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 p-6'>
				<div className='flex items-center justify-between'>
					<h2 className='text-2xl font-bold text-neutral-900 dark:text-white'>
						Témoignages
					</h2>
					<div className='flex gap-2'>
						<button
							onClick={prev}
							className='p-2 rounded-xl border border-black/10 dark:border-white/10'
							aria-label='Précédent'
						>
							◀
						</button>
						<button
							onClick={next}
							className='p-2 rounded-xl border border-black/10 dark:border-white/10'
							aria-label='Suivant'
						>
							▶
						</button>
					</div>
				</div>
				<div className='mt-4 min-h-28'>
					<figure className='transition-opacity duration-300'>
						<blockquote className='text-lg text-neutral-800 dark:text-neutral-200'>
							“{data[idx].quote}”
						</blockquote>
						<figcaption className='mt-2 text-sm text-neutral-600 dark:text-neutral-400'>
							— {data[idx].name}, {data[idx].role}
						</figcaption>
					</figure>
				</div>
				<div className='flex gap-2 mt-4'>
					{data.map((_, i) => (
						<span
							key={i}
							className={`h-1 flex-1 rounded-full ${
								i === idx
									? "bg-emerald-500"
									: "bg-neutral-300 dark:bg-neutral-700"
							}`}
						/>
					))}
				</div>
			</div>
		</div>
	);
}

function Contact() {
	return (
		<div className='mx-auto max-w-6xl px-4'>
			<div className='grid md:grid-cols-2 gap-8'>
				<div>
					<h2 className='text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white'>
						Contact
					</h2>
					<p className='mt-3 text-neutral-700 dark:text-neutral-300'>
						Pour toute question, proposition d’atelier ou partenariat.
					</p>
					<ul className='mt-6 space-y-2 text-neutral-800 dark:text-neutral-200'>
						<li>✉ contact@react-wordpress.com</li>
						<li>🌐 react-wordpress.com</li>
						<li>📍 Montréal, QC</li>
					</ul>
				</div>
				<div className='rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-white/50 dark:bg-white/5 backdrop-blur'>
					<label className='block text-sm font-medium text-neutral-800 dark:text-neutral-200'>
						Sujet
					</label>
					<input
						className='mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900 px-3 py-2'
						placeholder='Votre sujet'
					/>
					<label className='block text-sm font-medium text-neutral-800 dark:text-neutral-200 mt-4'>
						Message
					</label>
					<textarea
						className='mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900 px-3 py-2'
						rows={5}
						placeholder='Votre message'
					/>
					<button
						type='button'
						className='mt-5 w-full px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold'
					>
						Envoyer
					</button>
				</div>
			</div>
		</div>
	);
}

function Footer() {
	return (
		<footer className='py-12 border-t border-black/5 dark:border-white/5 mt-16'>
			<div className='mx-auto max-w-6xl px-4 text-center'>
				<div className='flex items-center justify-center gap-6 mb-4'>
					<a
						href='#'
						className='hover:underline text-sm text-neutral-700 dark:text-neutral-300'
					>
						Mentions légales
					</a>
					<a
						href='#'
						className='hover:underline text-sm text-neutral-700 dark:text-neutral-300'
					>
						Politique de confidentialité
					</a>
					<a
						href='#contact'
						className='hover:underline text-sm text-neutral-700 dark:text-neutral-300'
					>
						Contact
					</a>
				</div>
				<p className='text-neutral-600 dark:text-neutral-400'>
					© {new Date().getFullYear()} AfroWomen Workshops — Tous droits
					réservés
				</p>
			</div>
		</footer>
	);
}

export default function OnePageAWW({
	title = "AfroWomen Workshops",
	email = "contact@afrowomenworkshops.com",
	heroVariant = "classic", // ← défaut
	heroImage = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600", // ← défaut
}) {
	const { enabled, setEnabled } = useDarkMode();
	const active = useActiveSection(sections.map((s) => s.id));

	useEffect(() => {
		const handler = (e) => {
			const tgt = e.target.closest('a[href^="#"]');
			if (!tgt) return;
			const id = tgt.getAttribute("href").slice(1);
			const el = document.getElementById(id);
			if (el) {
				e.preventDefault();
				window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
			}
		};
		document.addEventListener("click", handler);
		return () => document.removeEventListener("click", handler);
	}, []);

	return (
		<div className='font-sans antialiased bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100'>
			<a
				href='#content'
				className='sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-yellow-300 focus:text-black focus:px-3 focus:py-1 rounded'
			>
				Aller au contenu
			</a>
			<Nav
				onToggleTheme={() => setEnabled(!enabled)}
				dark={enabled}
				active={active}
			/>
			<main id='content' className='pt-20'>
				<Section id='home'>
					<Hero heroVariant={heroVariant} heroImage={heroImage} />
				</Section>
				<Section id='about'>
					<About />
				</Section>
				<Section id='volunteer'>
					<Volunteer />
				</Section>
				<Section id='testimonials'>
					<Testimonials />
				</Section>
				<Section id='contact'>
					<Contact />
				</Section>
				<Footer />
			</main>
		</div>
	);
}
