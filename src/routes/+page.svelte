<script>
	import { siteTitle } from '$lib/config';
</script>

<svelte:head>
	<title>{siteTitle} — Building Construction / BIM & Dalux</title>
</svelte:head>

<!-- Hero: text-led, drawing shown in full within a bounded frame -->
<section class="grid lg:grid-cols-[1.1fr_1fr] min-h-[70vh] lg:min-h-[85vh] bg-ink text-paper">
	<div class="flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-10 lg:py-14">
		<p class="tracking-[0.35em] text-[11px] font-light uppercase">
			Building Construction &nbsp;/&nbsp; BIM &nbsp;/&nbsp; Dalux
		</p>

		<div>
			<h1 class="font-serif font-light text-5xl sm:text-6xl lg:text-7xl leading-[1.02]">
				Dimitrian<br />Cebotaru
			</h1>
			<p class="mt-8 max-w-md font-light text-paper/80 leading-relaxed">
				Building construction graduate from VIA University College, working across Dalux FM
				administration and architectural drafting. Seeking junior Bygningskonstruktør and BIM
				roles in Denmark, or fully remote.
			</p>
		</div>

		<div class="flex flex-wrap gap-x-10 gap-y-3 text-sm font-light tracking-wide">
			<a href="/work/ugbl-skole" class="border-b border-paper/40 hover:border-paper pb-0.5 transition-colors">Selected Work</a>
			<a href="/about" class="border-b border-paper/40 hover:border-paper pb-0.5 transition-colors">About</a>
			<a href="/contact" class="border-b border-paper/40 hover:border-paper pb-0.5 transition-colors">Contact</a>
		</div>
	</div>
	<div class="flex items-center justify-center p-8 sm:p-12 lg:p-16 min-h-[40vh] bg-paper/[0.04]">
		<img
			src="/images/work/ugbl-skole/elevation-north-1.jpg"
			alt="UGBL Skole — north elevation"
			class="max-w-full max-h-[55vh] w-auto h-auto object-contain"
		/>
	</div>
</section>

<!-- Quiet fact row -->
<section class="border-b border-ink-100 dark:border-ink-700">
	<div class="max-w-6xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-2 md:grid-cols-4">
		{#each [['Bachelor', 'Building Construction, VIA'], ['CBRE', 'Current employer'], ['Dalux FM', 'System administration'], ['Denmark', 'Or fully remote']] as [big, small], i}
			<div class="py-10 sm:py-14 pl-0 sm:pl-8 {i > 0 ? 'sm:border-l border-ink-100 dark:border-ink-700' : ''} {i > 1 ? 'border-t sm:border-t-0 border-ink-100 dark:border-ink-700' : ''}">
				<p class="font-serif font-light text-2xl text-ink dark:text-paper">{big}</p>
				<p class="mt-1 text-xs tracking-widest2 uppercase text-ink-400 dark:text-paper/50">{small}</p>
			</div>
		{/each}
	</div>
</section>

<!-- Experience — quiet, text-led -->
<section class="max-w-6xl mx-auto px-6 sm:px-12 lg:px-20 py-20 md:py-28">
	<p class="text-xs tracking-widest2 uppercase text-ink-400 dark:text-paper/50 mb-10">Experience</p>
	<div class="grid md:grid-cols-[220px_1fr] gap-6 md:gap-20">
		<div>
			<h2 class="font-serif font-light text-2xl text-ink dark:text-paper">CBRE</h2>
			<p class="mt-2 text-sm text-ink-400 dark:text-paper/50">2023 — Present, Denmark</p>
		</div>
		<div class="max-w-2xl">
			<h3 class="font-serif font-light text-xl text-ink dark:text-paper">Administration Supporter, Dalux FM &amp; CAD Designer</h3>
			<ul class="mt-6 space-y-4 text-ink-400 dark:text-paper/60 font-light text-sm tracking-wide leading-relaxed list-none">
				<li class="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-ink-100 dark:before:text-paper/20">Dalux FM system administration — asset tracking, digitalisation, operations and ticket management</li>
				<li class="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-ink-100 dark:before:text-paper/20">Centralised documentation storage; review and correction of technical plans</li>
				<li class="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-ink-100 dark:before:text-paper/20">Architectural drafting in AutoCAD and Revit as part of the CAD Designer team</li>
				<li class="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-ink-100 dark:before:text-paper/20">Design of emergency escape plans and physical inspections of buildings</li>
			</ul>
		</div>
	</div>
</section>

<!-- Selected work — one quiet, large entry -->
<section class="border-t border-ink-100 dark:border-ink-700">
	<a href="/work/ugbl-skole" class="group block">
		<div class="max-w-6xl mx-auto px-6 sm:px-12 lg:px-20 py-20 md:py-28">
			<p class="text-xs tracking-widest2 uppercase text-ink-400 dark:text-paper/50 mb-6">Selected Work</p>
			<div class="flex items-baseline justify-between gap-6 flex-wrap">
				<h2 class="font-serif font-light text-4xl md:text-6xl text-ink dark:text-paper group-hover:opacity-60 transition-opacity">
					UGBL Skole
				</h2>
				<span class="text-sm tracking-widest2 uppercase text-ink-400 dark:text-paper/50 group-hover:text-ink dark:group-hover:text-paper transition-colors">
					View project →
				</span>
			</div>
			<p class="mt-6 max-w-xl text-ink-400 dark:text-paper/60 font-light leading-relaxed">
				Bachelor exam project — a full building design and construction documentation process,
				from architectural proposal through structural and regulatory compliance, to tender.
			</p>
		</div>
		<div class="w-full bg-ink-50 dark:bg-ink-700/30 flex items-center justify-center px-6 sm:px-12 py-10 sm:py-14">
			<img
				src="/images/work/ugbl-skole/plan-ground-1.jpg"
				alt="UGBL Skole ground floor plan"
				class="max-w-full max-h-[60vh] w-auto h-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-700"
			/>
		</div>
	</a>
</section>
