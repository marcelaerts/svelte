<script lang="ts">
  import type { LucideIcon } from '@lucide/svelte';

  interface Props {
    description: string;
    icon: LucideIcon;
    title: string;
  }

  let { description, icon: Icon, title }: Props = $props();
</script>

<div
  class="col-span-full flex flex-col items-center gap-3 rounded-lg border border-dashed border-border px-6 py-16 text-center"
>
  <Icon class="size-10 text-muted-foreground" aria-hidden="true" />
  <p class="text-lg font-semibold">{title}</p>
  <p class="text-sm text-muted-foreground">
    {description}
  </p>
</div>
