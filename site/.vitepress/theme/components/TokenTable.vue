<script setup lang="ts">
// 列出 token。groups：要顯示的分組名稱（逗號分隔）；不給就全部。
import { computed } from 'vue';
import { data } from '../../ds.data.mts';
import RefText from './RefText.vue';

const props = defineProps<{ groups?: string }>();
type Token = { name: string; value: string; dark?: string; darkPending?: true; desc?: string };
type Group = { group: string; desc: string; tokens: Token[] };
const shown = computed<Group[]>(() => {
  const wanted = props.groups?.split(',').map((s) => s.trim()).filter(Boolean);
  return (data.tokens as Group[]).filter((g) => !wanted || wanted.includes(g.group));
});
// 分組裡有任何一個 token 有深色值、或標了還沒有，才多一欄
const hasDark = (g: Group) => g.tokens.some((t) => t.dark || t.darkPending);
const isColor = (t: Token) => /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(t.value);
// 值是 var(--另一個 token, #色碼) 時，色塊畫備用的色碼（core.scss 的寫法就是兩者同值）
const swatch = (t: Token) => (t.value.startsWith('var(') ? t.value.match(/#[0-9a-f]{3,8}\b/i)?.[0] : t.value);
// core.scss 的寫法含跳脫斜線（--text\/body），寫進 CSS 值時照原樣即可
</script>

<template>
  <div v-for="g in shown" :key="g.group" data-testid="token-group">
    <h4>{{ g.group }}（<RefText :text="g.desc" />）</h4>
    <table class="ds-table">
      <thead><tr><th>token</th><th>{{ hasDark(g) ? '淺色' : '值' }}</th><th v-if="hasDark(g)">深色</th><th>說明</th></tr></thead>
      <tbody>
        <tr v-for="(t, i) in g.tokens" :key="t.name + i">
          <td><code>{{ t.name }}</code></td>
          <td><span v-if="isColor(t)" class="ds-swatch" :style="{ background: swatch(t) }"></span><code>{{ t.value }}</code></td>
          <td v-if="hasDark(g)"><template v-if="t.dark"><span class="ds-swatch" :style="{ background: t.dark }"></span><code>{{ t.dark }}</code></template><template v-else>{{ t.darkPending ? '還沒有' : '同淺色' }}</template></td>
          <td><RefText :text="t.desc" /></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
