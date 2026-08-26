<script>
	const stages = [
		{ n: '01', label: 'Project Proposal' },
		{ n: '02', label: 'Regulatory Project' },
		{ n: '03', label: 'Tender' }
	];

	const plates = [
		{ title: 'Site & Location', stage: 'Project Proposal', src: '/images/work/ugbl-skole/site-location-1.jpg', desc: 'Site plan — building footprint, access and surrounding context.' },
		{ title: 'Ground Floor Plan', stage: 'Project Proposal', src: '/images/work/ugbl-skole/plan-ground-1.jpg', desc: 'Ground floor layout — classrooms, common areas and circulation.' },
		{ title: 'First Floor Plan', stage: 'Project Proposal', src: '/images/work/ugbl-skole/plan-first-1.jpg', desc: 'First floor layout, room programme and structural grid.' },
		{ title: 'North Elevation', stage: 'Regulatory Project', src: '/images/work/ugbl-skole/elevation-north-1.jpg', desc: 'North facade elevation, materials and openings.' },
		{ title: 'Longitudinal Section', stage: 'Regulatory Project', src: '/images/work/ugbl-skole/section-long-1.jpg', desc: 'Long section — floor build-ups, ceiling heights and roof construction.' },
		{ title: 'Window Detail', stage: 'Tender', src: '/images/work/ugbl-skole/detail-window-1.jpg', desc: 'Construction detail, 1:10 — window head, jamb and sill build-up.' },
		{ title: 'Erection Drawing', stage: 'Tender', src: '/images/work/ugbl-skole/tender-erection-1.jpg', desc: 'Structural erection drawing prepared for tender.' }
	];
</script>

<svelte:head>
	<title>UGBL Skole — Bachelor Project</title>
</svelte:head>

<!-- Cover -->
<section class="relative w-full min-h-[70vh] bg-ink flex flex-col">
	<div class="flex-1 flex items-center justify-center px-6 sm:px-12 py-14">
		<img
			src="/images/work/ugbl-skole/plan-ground-1.jpg"
			alt="UGBL Skole ground floor plan"
			class="max-w-full max-h-[45vh] w-auto h-auto object-contain opacity-90"
		/>
	</div>
	<div class="px-6 sm:px-12 lg:px-20 pb-14 text-paper">
		<p class="tracking-[0.35em] text-[11px] font-light uppercase mb-6">
			Bachelor Exam Project &nbsp;/&nbsp; VIA University College
		</p>
		<h1 class="font-serif font-light text-6xl sm:text-8xl">UGBL Skole</h1>
		<p class="mt-6 max-w-lg font-light text-paper/80 leading-relaxed">
			From architectural proposal, through structural and fire-regulation compliance, to a
			construction-ready tender package.
		</p>
	</div>
</section>

<!-- Stage index -->
<section class="border-b border-ink-100 dark:border-ink-700">
	<div class="max-w-6xl mx-auto px-6 sm:px-12 lg:px-20 grid sm:grid-cols-3">
		{#each stages as s, i}
			<div class="py-10 {i > 0 ? 'sm:border-l border-ink-100 dark:border-ink-700 sm:pl-8' : ''} {i > 0 ? 'border-t sm:border-t-0 border-ink-100 dark:border-ink-700' : ''}">
				<span class="text-xs tracking-widest2 uppercase text-ink-400 dark:text-paper/50">{s.n}</span>
				<h3 class="mt-2 font-serif font-light text-xl text-ink dark:text-paper">{s.label}</h3>
			</div>
		{/each}
	</div>
</section>

<!-- Plates -->
{#each plates as p}
	<section class="border-b border-ink-100 dark:border-ink-700">
		<div class="max-w-6xl mx-auto px-6 sm:px-12 lg:px-20 pt-16 md:pt-20 pb-8">
			<p class="text-xs tracking-widest2 uppercase text-ink-400 dark:text-paper/50 mb-3">{p.stage}</p>
			<h2 class="font-serif font-light text-3xl text-ink dark:text-paper">{p.title}</h2>
			<p class="mt-3 max-w-lg text-ink-400 dark:text-paper/60 font-light">{p.desc}</p>
		</div>
		<img src={p.src} alt={p.title} loading="lazy" class="w-full" />
		<div class="pb-16 md:pb-20"></div>
	</section>
{/each}

<!-- Back / next -->
<section class="max-w-6xl mx-auto px-6 sm:px-12 lg:px-20 py-16 flex justify-between text-sm tracking-wide">
	<a href="/" class="border-b border-ink-400/40 hover:border-ink dark:hover:border-paper pb-0.5 transition-colors">← Home</a>
	<a href="/about" class="border-b border-ink-400/40 hover:border-ink dark:hover:border-paper pb-0.5 transition-colors">About Dimitrian →</a>
</section>
