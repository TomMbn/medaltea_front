<template>
  <a href="#" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:text-vert-900 focus:rounded-full focus:px-5 focus:py-2 focus:shadow-douce" @click.prevent="allerAuContenu">Aller au contenu</a>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
const route = useRoute()

function allerAuContenu() {
  const main = document.querySelector('main')
  if (!main) return
  main.setAttribute('tabindex', '-1')
  main.focus()
  main.scrollIntoView()
}

useHead(() => ({
  htmlAttrs: { lang: 'fr' },
  link: [{ rel: 'canonical', href: `https://leya-sante.fr${route.path === '/' ? '' : route.path.replace(/\/$/, '')}` }],
}))
</script>
