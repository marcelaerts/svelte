<script lang="ts">
  import './layout.css';
  import favicon from '#lib/assets/favicon.svg';
  import { Header } from '#lib/components/Header/index.ts';
  import { NavigationLoader } from '#lib/components/NavigationLoader/index.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<a
  href="#main-content"
  class="sr-only rounded-full border border-border bg-background/90 text-sm font-semibold text-foreground shadow-2xl shadow-black/60 backdrop-blur-md focus:not-sr-only focus:fixed focus:top-27 focus:left-6 focus:z-50 focus:px-5 focus:py-2.5 focus:ring-2 focus:ring-primary focus:outline-none md:focus:top-19 md:focus:left-12"
  >Naar inhoud</a
>
<Header />
<NavigationLoader />

<main class="min-h-screen scroll-mt-24 overflow-x-clip md:scroll-mt-16" id="main-content">
  {@render children()}
</main>
