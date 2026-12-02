<script lang="ts">
  import SearchIcon from '@lucide/svelte/icons/search';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { SITE_NAME } from '#lib/constants.ts';
  import { debounce } from '#lib/helpers/debounce.ts';
  import { cn } from '#lib/utils.ts';

  const navLinkClass = cn(
    'relative block rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-foreground/70 transition hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none focus-visible:ring-inset aria-[current=page]:font-semibold aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-primary md:text-base'
  );

  const NAV_LINKS = [
    { href: '/', name: 'Home' },
    { href: '/movies', name: 'Films' },
    { href: '/series', name: 'Series' },
    { href: '/my-list', name: 'Mijn lijst' }
  ] as const;

  function search(value: string) {
    const searchValue = value.trim();
    const url = searchValue
      ? resolve(`/search?q=${encodeURIComponent(value)}`)
      : resolve(`/search`);
    debounce(() =>
      goto(url, {
        reset: false,
        replace: page.url.pathname === '/search'
      })
    );
  }
</script>

<header
  class="sticky top-0 z-40 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border bg-background/80 px-6 pt-3 pb-2 backdrop-blur-md md:h-16 md:flex-nowrap md:gap-10 md:px-12 md:py-0"
>
  <a
    href={resolve('/')}
    class="shrink-0 rounded-md text-xl font-bold tracking-tight text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none md:text-2xl"
  >
    {SITE_NAME}
  </a>
  <nav
    class="order-last -mx-3 min-w-0 basis-full scrollbar-none overflow-x-auto md:order-none md:mx-0 md:flex-1 md:basis-auto"
  >
    <ul class="flex items-center gap-1 md:gap-2">
      {#each NAV_LINKS as link (link.href)}
        <li>
          <a
            href={resolve(link.href)}
            class={navLinkClass}
            aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.name}</a
          >
        </li>
      {/each}
    </ul>
  </nav>
  <form
    method="get"
    action={resolve('/search')}
    role="search"
    class="relative ml-auto shrink-0 md:ml-0"
  >
    <label for="search" class="sr-only">Zoeken</label>
    <SearchIcon
      class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-foreground/50"
      aria-hidden="true"
    />
    <input
      id="search"
      name="q"
      type="search"
      placeholder="Zoeken..."
      value={page.url.searchParams.get('q')}
      class="h-9 w-36 rounded-full border border-border bg-foreground/5 pr-3 pl-9 text-sm text-foreground transition-[width,background-color] placeholder:text-foreground/50 focus:w-48 focus:bg-background focus:ring-2 focus:ring-primary focus:outline-none md:w-48 md:focus:w-64"
      oninput={(e) => search(e.currentTarget.value)}
    />
  </form>
</header>
