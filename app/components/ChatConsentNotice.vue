<template>
  <div class="text-left text-vert-900" :class="inline ? 'border-t border-bleu-100 pt-4' : 'bg-white border border-bleu-100 rounded-[20px] px-5 py-4'">
    <label class="flex items-start gap-3 text-[15px] lg:text-[16px] leading-snug cursor-pointer">
      <input v-model="checked" type="checkbox" class="mt-1 w-5 h-5 shrink-0 accent-vert-900" />
      <span>J’ai 18 ans ou plus et j’accepte que mes messages, qui peuvent contenir des informations sur ma santé, soient transmis à Google (Gemini) pour générer les réponses de Léya. Je peux retirer cet accord à tout moment. <NuxtLink to="/politique-de-confidentialite" class="underline">En savoir plus</NuxtLink></span>
    </label>
    <button type="button" class="mt-3 bg-vert-900 text-white rounded-full px-5 py-2 text-[16px] font-medium disabled:opacity-50 disabled:cursor-not-allowed" :disabled="!checked" @click="$emit('accept')">Commencer la conversation</button>
  </div>
</template>

<script setup>
// inline : intégré à la carte de saisie de l'accueil, sans cadre propre
defineProps({ inline: { type: Boolean, default: false } })
defineEmits(['accept'])
const checked = ref(false)
</script>
