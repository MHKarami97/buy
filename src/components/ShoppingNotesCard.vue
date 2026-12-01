<script setup>
import { computed, ref } from 'vue'
import { useChecklistStore } from '../stores/checklistStore'
import AppIcon from './AppIcon.vue'

var props = defineProps({
  scope: { type: String, default: 'main' }
})

var store = useChecklistStore()
var newNote = ref('')
var isCompletedExpanded = ref(false)

var notes = computed(() => store.notesFor(props.scope))
var pendingNotes = computed(() => notes.value.filter((note) => !note.isChecked))
var completedNotes = computed(() => notes.value.filter((note) => note.isChecked))

function addNote() {
  store.addShoppingNote(newNote.value, props.scope)
  newNote.value = ''
}

function toggleNote(noteId) {
  store.toggleShoppingNote(noteId, props.scope)
}
</script>

<template>
  <section class="rounded-xl border border-slate-100 dark:border-slate-700/60 bg-white dark:bg-slate-800 overflow-hidden">
    <div class="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-700/60">
      <div>
        <h2 class="text-sm font-semibold">نوت‌های لیست خرید</h2>
        <p class="text-xs text-slate-400 mt-1">{{ pendingNotes.length }} مورد باقی‌مانده</p>
      </div>
      <span class="text-xl" aria-hidden="true">📝</span>
    </div>

    <div class="p-3 space-y-3">
      <form class="flex gap-2" @submit.prevent="addNote">
        <input
          v-model="newNote"
          type="text"
          placeholder="مثلاً تماس با فروشگاه"
          class="flex-1 min-w-0 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
        />
        <button type="submit" class="min-h-[44px] px-4 rounded-xl bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors">افزودن</button>
      </form>

      <div v-if="pendingNotes.length" class="space-y-2">
        <label
          v-for="note in pendingNotes"
          :key="note.id"
          class="group flex items-center gap-3 rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-slate-50/80 dark:bg-slate-700/30 px-3 py-2.5 min-h-[46px] cursor-pointer select-none transition-all duration-150 hover:border-brand-200 hover:bg-brand-50/30 dark:hover:border-slate-600 dark:hover:bg-slate-700/50"
        >
          <input
            type="checkbox"
            class="peer sr-only"
            :checked="note.isChecked"
            @change="toggleNote(note.id)"
          />
          <span
            class="size-6 shrink-0 rounded-lg border-2 border-slate-300 dark:border-slate-500 bg-white dark:bg-slate-800/80 shadow-sm flex items-center justify-center text-white transition-all duration-150 group-hover:border-brand-400 dark:group-hover:border-brand-400 group-active:scale-90 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-400/50 peer-focus-visible:ring-offset-1 dark:peer-focus-visible:ring-offset-slate-800"
            aria-hidden="true"
          />
          <span class="flex-1 min-w-0 text-sm text-slate-700 dark:text-slate-200">{{ note.text }}</span>
        </label>
      </div>
      <p v-else class="rounded-xl border border-dashed border-slate-200 dark:border-slate-700 px-3 py-4 text-center text-xs text-slate-400">
        هنوز چیزی اضافه نشده است
      </p>
    </div>

    <div v-if="completedNotes.length" class="border-t border-slate-100 dark:border-slate-700/60 pt-2">
      <button
        type="button"
        class="flex w-full items-center justify-between px-4 py-2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        @click="isCompletedExpanded = !isCompletedExpanded"
      >
        <span>انجام شده‌ها <span class="text-slate-300 dark:text-slate-600">({{ completedNotes.length }})</span></span>
        <span>{{ isCompletedExpanded ? '⌃' : '⌄' }}</span>
      </button>
      <div v-if="isCompletedExpanded" class="space-y-2 px-3 pb-3">
        <label
          v-for="note in completedNotes"
          :key="note.id"
          class="group flex items-center gap-3 rounded-xl border border-emerald-200/70 dark:border-emerald-800/40 bg-emerald-50/40 dark:bg-emerald-950/20 px-3 py-2.5 min-h-[46px] cursor-pointer select-none transition-all duration-150 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30"
        >
          <input
            type="checkbox"
            class="peer sr-only"
            :checked="note.isChecked"
            @change="toggleNote(note.id)"
          />
          <span
            class="size-6 shrink-0 rounded-lg border-2 border-emerald-500 bg-emerald-500 text-white shadow-sm shadow-emerald-500/20 flex items-center justify-center transition-all duration-150 group-active:scale-90 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400/50 peer-focus-visible:ring-offset-1 dark:peer-focus-visible:ring-offset-slate-800"
            aria-hidden="true"
          >
            <AppIcon name="check" :size="14" :stroke-width="2.8" class="animate-check-pop" />
          </span>
          <span class="flex-1 min-w-0 text-sm text-slate-400 dark:text-slate-500 line-through">{{ note.text }}</span>
        </label>
      </div>
    </div>
  </section>
</template>
