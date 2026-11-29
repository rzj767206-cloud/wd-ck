<script setup>
import { onMounted, ref } from 'vue'
import SpringDrag from './SpringDrag.vue'

const emit = defineEmits(['back-to-top'])

const noteColors = [
  { id: 'cream', bg: '#f8eccf', pin: '#d87a62', label: '奶油黄' },
  { id: 'peach', bg: '#f5d8c8', pin: '#b96452', label: '暖杏粉' },
  { id: 'sage', bg: '#d7e5dc', pin: '#5d8476', label: '雾霾绿' },
  { id: 'sky', bg: '#d4e4ee', pin: '#567c96', label: '晴空蓝' },
]

const defaultNotes = [
  {
    id: 'seed-1',
    name: 'RJ',
    message: '谢谢你一路滑到这里，看完我的一天。欢迎在旁边写一张便签留在这里。',
    color: 'cream',
    date: '今天',
    tilt: -2.2,
  },
  {
    id: 'seed-2',
    name: '路过的摄影师',
    message: '很喜欢第 3 幕的黄昏街景和黑板手绘，光影氛围很温暖！',
    color: 'sky',
    date: '访客',
    tilt: 1.8,
  },
  {
    id: 'seed-3',
    name: '深夜剪辑搭子',
    message: '同款深夜戴耳机调时间线，期待看到你的完整 SHOWREEL！',
    color: 'peach',
    date: '访客',
    tilt: -1.4,
  },
]

const name = ref('')
const message = ref('')
const selectedColor = ref('cream')
const notes = ref([])
const notesListEl = ref(null)
const submitting = ref(false)
const statusTip = ref('')
const adminOpen = ref(false)
const adminMode = ref(false)
const adminInput = ref('')
const adminToken = ref('')
const adminError = ref('')
const adminChecking = ref(false)

async function verifyAdmin() {
  const pwd = adminInput.value.trim()
  if (!pwd || adminChecking.value) return
  adminChecking.value = true
  adminError.value = ''
  try {
    const res = await fetch('/api/admin/verify', {
      method: 'POST',
      headers: { 'x-admin-token': pwd },
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      adminError.value = data.error || '密码验证失败'
      return
    }
    adminToken.value = pwd
    adminMode.value = true
    adminOpen.value = false
    adminInput.value = ''
  } catch {
    adminError.value = '无法连接服务器验证'
  } finally {
    adminChecking.value = false
  }
}

function exitAdmin() {
  adminMode.value = false
  adminToken.value = ''
  adminOpen.value = false
  adminError.value = ''
}

async function deleteNote(id) {
  if (!adminMode.value || !adminToken.value) return
  try {
    const res = await fetch(`/api/notes/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'x-admin-token': adminToken.value },
    })
    if (res.ok) {
      notes.value = notes.value.filter(n => n.id !== id)
      saveLocalCache(notes.value)
    } else if (res.status === 403) {
      exitAdmin()
    }
  } catch { /* ignore transient network failure */ }
}

function colorInfo(id) {
  return noteColors.find(c => c.id === id) || noteColors[0]
}

function saveLocalCache(list) {
  try {
    localStorage.setItem('portfolio-guestbook-v2', JSON.stringify(list))
  } catch { /* storage may be disabled */ }
}

function loadLocalCache() {
  try {
    const saved = JSON.parse(localStorage.getItem('portfolio-guestbook-v2') || '[]')
    return Array.isArray(saved) && saved.length ? saved : [...defaultNotes]
  } catch {
    return [...defaultNotes]
  }
}

async function submitNote() {
  const text = message.value.trim()
  if (!text || submitting.value) return
  submitting.value = true
  statusTip.value = ''

  try {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        message: text,
        color: selectedColor.value,
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      statusTip.value = data.error || '提交失败，请稍后重试'
      return
    }
    if (data.note) {
      notes.value.unshift(data.note)
      notes.value = notes.value.slice(0, 100)
      saveLocalCache(notes.value)
    }
  } catch {
    // Graceful local-dev fallback if backend is not running locally
    const now = new Date()
    const dateStr = `${now.getMonth() + 1}/${now.getDate()}`
    const tilt = Number(((Math.random() * 5) - 2.5).toFixed(1))
    const entry = {
      id: `note-${Date.now()}`,
      name: name.value.trim() || '匿名访客',
      message: text,
      color: selectedColor.value,
      date: dateStr,
      tilt,
    }
    notes.value.unshift(entry)
    notes.value = notes.value.slice(0, 100)
    saveLocalCache(notes.value)
  } finally {
    submitting.value = false
  }

  name.value = ''
  message.value = ''
  if (notesListEl.value) {
    notesListEl.value.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onMounted(async () => {
  try {
    const res = await fetch('/api/notes', { cache: 'no-store' })
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data.notes)) {
        notes.value = data.notes
        saveLocalCache(data.notes)
        return
      }
    }
  } catch { /* fallback to localStorage */ }
  notes.value = loadLocalCache()
})
</script>

<template>
  <section id="guestbook" class="guestbook-page" aria-label="访客留言板">
    <div class="gb-inner">
      <header class="gb-header">
        <span class="gb-kicker">GUESTBOOK</span>
        <h2 class="gb-title">
          <span>这里是便签墙，欢迎来水</span>
          <svg class="gb-title-doodle" viewBox="0 0 46 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Hand-drawn playful smiley face -->
            <g transform="translate(21 22) rotate(8)">
              <path d="M-14 -1c0-9 6-14 14-14s15 5 14 14c0 9-6 14-14 14s-14-5-14-14Z" fill="#fae4a6" stroke="#3b2c26" stroke-width="2.6" stroke-linejoin="round" />
              <!-- Mischievous happy squinting eyes ^ ^ -->
              <path d="M-7.5 -2.5c1.6-3 4.2-3 5.6 0M2.5 -2.5c1.6-3 4.2-3 5.6 0" stroke="#3b2c26" stroke-width="2.3" stroke-linecap="round" />
              <!-- Rosy blush ticks -->
              <path d="M-10.5 2.5l2.6-1M8 2.5l2.6-1" stroke="#e48b74" stroke-width="1.8" stroke-linecap="round" />
              <!-- Big playful grin -->
              <path d="M-6 3.5c2.2 5.2 9.8 5.2 12 0" fill="#e68470" stroke="#3b2c26" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <!-- Cute little water-splash drops for "来水" -->
            <path d="M39 7c1.6 2.8 2.6 4.4 2.6 5.8a2.6 2.6 0 1 1-5.2 0c0-1.4 1-3 2.6-5.8Z" fill="#8ecae6" stroke="#3b2c26" stroke-width="1.6" stroke-linejoin="round" />
            <path d="M43 17c1 1.7 1.6 2.7 1.6 3.5a1.6 1.6 0 1 1-3.2 0c0-.8.6-1.8 1.6-3.5Z" fill="#8ecae6" stroke="#3b2c26" stroke-width="1.4" stroke-linejoin="round" />
          </svg>
        </h2>
        <p>五幕旅程到这里告一段落。写下一句话贴在墙上，或者回到开头再走一遍。</p>
      </header>

      <div class="gb-grid">
        <!-- Left: Tactile Note Composer -->
        <form class="gb-composer" :style="{ backgroundColor: colorInfo(selectedColor).bg }" @submit.prevent="submitNote">
          <span class="gb-pin" :style="{ backgroundColor: colorInfo(selectedColor).pin }"></span>
          <h3>写一张新便签</h3>

          <div class="gb-colors" role="radiogroup" aria-label="选择便签纸颜色">
            <button
              v-for="c in noteColors"
              :key="c.id"
              type="button"
              class="gb-swatch"
              :class="{ active: selectedColor === c.id }"
              :style="{ backgroundColor: c.bg }"
              :title="c.label"
              :aria-label="c.label"
              @click="selectedColor = c.id"
            ></button>
          </div>

          <label class="gb-field">
            <span>你的称呼</span>
            <input v-model="name" maxlength="20" placeholder="比如：路过的朋友" />
          </label>

          <label class="gb-field">
            <span>想说的话</span>
            <textarea v-model="message" maxlength="140" required placeholder="写下你的感受、建议，或打个招呼…"></textarea>
            <small class="gb-count">{{ message.length }} / 140</small>
          </label>

          <p v-if="statusTip" class="gb-status-tip" role="alert">{{ statusTip }}</p>
          <button type="submit" class="gb-submit" :disabled="submitting">
            {{ submitting ? '正在贴上…' : '贴到留言墙 ↗' }}
          </button>
        </form>

        <!-- Right: Corkboard Wall -->
        <div class="gb-wall">
          <div class="gb-wall-head">
            <span>软木便签墙</span>
            <div class="gb-wall-meta">
              <small>{{ notes.length }} 张便签</small>
              <button
                v-if="!adminMode"
                type="button"
                class="gb-admin-toggle"
                @click="adminOpen = !adminOpen; adminError = ''"
              >管理</button>
              <button
                v-else
                type="button"
                class="gb-admin-toggle is-active"
                @click="exitAdmin"
              >退出管理</button>
            </div>
          </div>

          <form v-if="adminOpen && !adminMode" class="gb-admin-bar" @submit.prevent="verifyAdmin">
            <input
              v-model="adminInput"
              type="password"
              autocomplete="current-password"
              placeholder="输入管理员密码"
              required
            />
            <button type="submit" :disabled="adminChecking">{{ adminChecking ? '验证中…' : '进入' }}</button>
            <button type="button" class="gb-admin-cancel" @click="adminOpen = false; adminError = ''">取消</button>
            <span v-if="adminError" class="gb-admin-err">{{ adminError }}</span>
          </form>
          <div ref="notesListEl" class="gb-notes" tabindex="0" aria-label="访客便签列表，可上下滚动">
            <SpringDrag v-for="item in notes" :key="item.id">
              <article
                class="gb-note"
                :style="{
                  backgroundColor: colorInfo(item.color).bg,
                  transform: `rotate(${item.tilt}deg)`,
                }"
              >
                <span class="gb-pin small" :style="{ backgroundColor: colorInfo(item.color).pin }"></span>
                <button
                  v-if="adminMode"
                  type="button"
                  class="gb-note-del"
                  title="删除这条便签"
                  aria-label="删除这条便签"
                  @pointerdown.stop
                  @click.stop="deleteNote(item.id)"
                >×</button>
                <p class="gb-note-text">{{ item.message }}</p>
                <footer class="gb-note-meta">
                  <strong>— {{ item.name }}</strong>
                  <span>{{ item.date }}</span>
                </footer>
              </article>
            </SpringDrag>
          </div>
        </div>
      </div>

      <footer class="gb-footer">
        <span class="gb-sign">RJ. · 创作者的一天</span>
        <button type="button" class="gb-top-btn" @click="emit('back-to-top')">回到故事开头 ↑</button>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.guestbook-page {
  position: relative;
  z-index: 12;
  min-height: 100svh;
  background: linear-gradient(180deg, #151b24 0%, #1a212c 22%, #1f242c 100%);
  color: #f6ecd6;
  padding: clamp(56px, 9vh, 96px) clamp(20px, 5vw, 64px) 48px;
  display: flex;
  align-items: center;
}

.gb-inner {
  width: min(100%, 1200px);
  margin: 0 auto;
}

.gb-header {
  margin-bottom: clamp(28px, 4.5vh, 44px);
}
.gb-kicker {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .22em;
  color: #e6c687;
  margin-bottom: 10px;
}
.gb-header h2 {
  margin: 0 0 10px;
  font-size: clamp(26px, 3.4vw, 40px);
  font-weight: 800;
  letter-spacing: -.02em;
  color: #faf0da;
}
.gb-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.gb-title-doodle {
  width: 1.18em;
  height: 1.08em;
  flex-shrink: 0;
  vertical-align: middle;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, .28));
}
.gb-header p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: rgba(246, 236, 214, .74);
  max-width: 560px;
}

.gb-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(20px, 3vw, 36px);
  align-items: start;
}

/* Composer Sticky Note (4 cols on desktop) */
.gb-composer {
  grid-column: span 4;
  position: relative;
  padding: 28px 24px 24px;
  border-radius: 8px;
  color: #3d312b;
  box-shadow: 0 20px 44px rgba(0, 0, 0, .38);
  transition: background-color .22s ease;
}
.gb-composer h3 {
  margin: 0 0 14px;
  font-size: 19px;
  font-weight: 800;
}
.gb-pin {
  position: absolute;
  top: -9px;
  left: 50%;
  width: 18px;
  height: 18px;
  transform: translateX(-50%);
  border-radius: 50%;
  border: 2.5px solid #2b221e;
  box-shadow: 0 3px 6px rgba(0, 0, 0, .3);
}
.gb-pin.small {
  top: -7px;
  width: 13px;
  height: 13px;
  border-width: 2px;
}

.gb-colors {
  display: flex;
  gap: 10px;
  margin-bottom: 18px;
}
.gb-swatch {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid rgba(59, 44, 38, .35);
  padding: 0;
  cursor: pointer;
  transition: transform .16s ease, border-color .16s ease;
}
.gb-swatch.active {
  border-color: #2b221e;
  transform: scale(1.18);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, .7);
}

.gb-field {
  display: block;
  margin-bottom: 14px;
}
.gb-field span {
  display: block;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 6px;
  opacity: .82;
}
.gb-field input,
.gb-field textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1.5px solid rgba(61, 49, 43, .22);
  border-radius: 6px;
  background: rgba(255, 252, 245, .72);
  color: #2f2622;
  font: inherit;
  font-size: 14px;
}
.gb-field input:focus,
.gb-field textarea:focus {
  outline: none;
  border-color: #4e655d;
  background: #fffdf8;
}
.gb-field textarea {
  min-height: 108px;
  resize: vertical;
  line-height: 1.55;
}
.gb-count {
  display: block;
  text-align: right;
  font-size: 11px;
  opacity: .6;
  margin-top: 4px;
}

.gb-status-tip {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 700;
  color: #b44332;
}
.gb-submit:disabled {
  opacity: .65;
  cursor: wait;
}
.gb-submit {
  width: 100%;
  padding: 11px 16px;
  border: 0;
  border-radius: 6px;
  background: #3d4f49;
  color: #faf2df;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background .18s ease, transform .18s ease;
}
.gb-submit:hover {
  background: #2f3f3a;
  transform: translateY(-1px);
}

/* Corkboard Wall (8 cols on desktop) */
.gb-wall {
  grid-column: span 8;
  padding: 24px;
  border-radius: 12px;
  background: #6d5344;
  border: 10px solid #8f6e59;
  box-shadow: inset 0 4px 18px rgba(0, 0, 0, .25), 0 22px 48px rgba(0, 0, 0, .42);
}
.gb-wall-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 18px;
  padding-bottom: 10px;
  border-bottom: 1px dashed rgba(248, 236, 207, .3);
  color: #f8eccf;
}
.gb-wall-head span {
  font-size: 15px;
  font-weight: 800;
  letter-spacing: .06em;
}
.gb-wall-head small {
  font-size: 12px;
  opacity: .75;
}
.gb-wall-meta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.gb-admin-toggle {
  border: 0;
  background: transparent;
  color: rgba(248, 236, 207, .38);
  font-size: 12px;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
  transition: color .18s ease, background-color .18s ease;
}
.gb-admin-toggle:hover,
.gb-admin-toggle.is-active {
  color: #f8eccf;
  background: rgba(248, 236, 207, .14);
}
.gb-admin-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  padding: 10px 12px;
  border-radius: 8px;
  background: rgba(36, 24, 18, .45);
  border: 1px solid rgba(248, 236, 207, .2);
}
.gb-admin-bar input {
  flex: 1 1 140px;
  min-width: 120px;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid rgba(248, 236, 207, .24);
  background: rgba(255, 255, 255, .08);
  color: #faf0da;
  font-size: 13px;
}
.gb-admin-bar button {
  padding: 6px 12px;
  border-radius: 6px;
  border: 0;
  background: #d87a62;
  color: #fff8ea;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.gb-admin-bar .gb-admin-cancel {
  background: rgba(255, 255, 255, .12);
  color: rgba(248, 236, 207, .85);
}
.gb-admin-err {
  width: 100%;
  font-size: 12px;
  color: #ffd0c4;
}
.gb-note-del {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 50%;
  background: rgba(190, 62, 48, .92);
  color: #fff8ea;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
  z-index: 4;
  transition: transform .15s ease, background-color .15s ease;
}
.gb-note-del:hover {
  transform: scale(1.12);
  background: #b92d1f;
}

.gb-notes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 18px;
  max-height: clamp(340px, 52svh, 500px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 12px 10px 14px 4px;
  scrollbar-width: thin;
  scrollbar-color: #c9a788 rgba(36, 24, 18, .25);
}
.gb-notes::-webkit-scrollbar {
  width: 7px;
}
.gb-notes::-webkit-scrollbar-track {
  background: rgba(36, 24, 18, .22);
  border-radius: 999px;
}
.gb-notes::-webkit-scrollbar-thumb {
  background: #c9a788;
  border-radius: 999px;
}
.gb-notes::-webkit-scrollbar-thumb:hover {
  background: #e2c4a3;
}
.gb-note {
  position: relative;
  padding: 18px 16px 14px;
  border-radius: 4px;
  color: #3b302a;
  box-shadow: 0 8px 18px rgba(0, 0, 0, .24);
  transition: transform .2s ease;
}
.gb-note:hover {
  transform: rotate(0deg) translateY(-3px) !important;
  z-index: 2;
}
.gb-note-text {
  margin: 0 0 14px;
  font-family: "ZCOOL KuaiLe", "Caveat", "Segoe Print", "KaiTi", cursive;
  font-size: 15.5px;
  line-height: 1.65;
  letter-spacing: .03em;
  overflow-wrap: anywhere;
}
.gb-note-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  opacity: .72;
}
.gb-note-meta strong { font-weight: 700; }

/* Footer */
.gb-footer {
  margin-top: clamp(32px, 5vh, 52px);
  padding-top: 20px;
  border-top: 1px solid rgba(246, 236, 214, .14);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.gb-sign {
  font-size: 13px;
  letter-spacing: .08em;
  opacity: .68;
}
.gb-top-btn {
  border: 1px solid rgba(246, 236, 214, .35);
  border-radius: 999px;
  background: transparent;
  color: #f6ecd6;
  padding: 8px 18px;
  font-size: 13px;
  cursor: pointer;
  transition: background .18s ease, color .18s ease;
}
.gb-top-btn:hover {
  background: #f6ecd6;
  color: #151b24;
}

@media (max-width: 960px) {
  .gb-grid {
    grid-template-columns: repeat(8, minmax(0, 1fr));
  }
  .gb-composer,
  .gb-wall {
    grid-column: 1 / -1;
  }
  .gb-wall {
    padding: 18px;
    border-width: 7px;
  }
}
@media (max-width: 600px) {
  .gb-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .gb-notes {
    grid-template-columns: 1fr;
  }
}
</style>
