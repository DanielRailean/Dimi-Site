<script>
	import { siteTitle } from '$lib/config';
</script>

<svelte:head>
	<title>About — {siteTitle}</title>
</svelte:head>

<section class="max-w-4xl mx-auto px-6 sm:px-12 lg:px-20 py-20 md:py-28 grid md:grid-cols-[220px_1fr] gap-10 md:gap-16 items-start">
	<img
		src="/images/dimi.png"
		alt="Dimitrian Cebotaru"
		class="w-40 h-40 md:w-full md:h-auto object-cover grayscale"
	/>
	<div>
		<p class="uppercase tracking-widest2 text-xs text-ink-400 dark:text-paper/50 mb-6">About</p>
		<h1 class="font-serif font-light text-3xl md:text-5xl text-ink dark:text-paper mb-8 leading-tight">
			Building construction graduate &amp; BIM / Dalux specialist
		</h1>
		<div class="space-y-4 text-ink-400 dark:text-paper/60 font-light leading-relaxed max-w-2xl">
			<p>
				I hold a Bachelor's degree in Architectural Technology and Construction Management
				(Bygningskonstruktør) from VIA University College in Horsens, Denmark.
			</p>
			<p>
				I currently work at CBRE — a vendor to Siemens — where I administer the Dalux FM system
				(asset tracking, digitalisation, operations and ticket management, centralised
				documentation), and support the CAD Designer team with architectural drafting in AutoCAD
				and Revit, emergency escape plan design, and physical building inspections.
			</p>
			<p>
				My bachelor exam project, <a href="/work/ugbl-skole" class="text-ink dark:text-paper border-b border-ink-400/40 hover:border-ink dark:hover:border-paper">UGBL Skole</a>,
				covers the full design and construction documentation process for a two-story school
				building — from outline proposal through structural, building services, regulatory
				approval, and tender stages.
			</p>
			<p>
				I'm looking for junior Bygningskonstruktør, BIM Coordinator, or digital construction
				roles — in Denmark (Midtjylland or remote/hybrid) or fully remote.
			</p>
		</div>

		<dl class="mt-12 grid grid-cols-2 gap-6 max-w-md text-sm">
			<div>
				<dt class="uppercase tracking-widest2 text-xs text-ink-400 dark:text-paper/50">Software</dt>
				<dd class="mt-2 text-ink-400 dark:text-paper/70 font-light">Dalux FM, AutoCAD, Revit, MS Office</dd>
			</div>
			<div>
				<dt class="uppercase tracking-widest2 text-xs text-ink-400 dark:text-paper/50">Languages</dt>
				<dd class="mt-2 text-ink-400 dark:text-paper/70 font-light">English, Romanian, Danish (learning)</dd>
			</div>
		</dl>
	</div>
</section>
