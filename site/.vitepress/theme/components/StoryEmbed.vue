<script setup lang="ts">
// 嵌入一支元件範例（可操作）。storyId 例如 button--default。
// height 是最小高度：範例回報內容高度後，框會跟著變高（scripts/story-frame-height.mjs，認 class ds-story）。
import { storyUrl } from '../links';

withDefaults(defineProps<{ id: string; height?: number; title?: string }>(), { height: 220, title: '元件範例' });
</script>

<template>
  <iframe class="ds-story" :src="storyUrl(id)" :height="height" :title="title" loading="lazy"></iframe>
</template>
