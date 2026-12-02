<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.ts';

  interface Props {
    title: string;
    videoKey: string;
  }

  let { title, videoKey }: Props = $props();
</script>

<Dialog.Content
  class="gap-0 overflow-hidden bg-black px-3 pt-14 pb-3 ring-foreground/15 sm:max-w-5xl sm:px-4 sm:pb-4"
>
  <Dialog.Title class="sr-only">Trailer van {title}</Dialog.Title>
  <div class="aspect-video w-full overflow-hidden rounded-md">
    <iframe
      src="https://www.youtube.com/embed/{videoKey}?autoplay=1"
      title="Trailer van {title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      class="h-full w-full border-0"
    ></iframe>
  </div>
</Dialog.Content>
