<script>
	import { siteTitle } from '$lib/config'
</script>


<footer class="mt-5 p-4 bg-paper p-6 dark:bg-ink-900 border-t border-ink-100 dark:border-ink-700 text-[overpass] relative bottom-0">
    <div class="">
        <p class="text-ink-400 text-center dark:text-paper/60">© {new Date().getFullYear()} <a href="https://github.com/ddlele" class="hover:underline">{siteTitle}</a>. All Rights Reserved.
        </p>
    </div>
</footer>

<style lang="postcss">
    p {
        @apply text-sm;
    }
</style>