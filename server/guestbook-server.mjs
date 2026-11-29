import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const PORT = Number(process.env.PORT || 3001)
const HOST = process.env.HOST || '127.0.0.1'
const DATA_FILE = process.env.DATA_FILE || '/var/lib/portfolio-guestbook/notes.json'
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || ''
const MAX_NOTES = 100
const ALLOWED_COLORS = new Set(['cream', 'peach', 'sage', 'sky'])

const DEFAULT_NOTES = [
  {
    id: 'seed-1',
    name: 'RJ',
    message: '谢谢你一路滑到这里，看完我的一天。欢迎在旁边写一张便签留在这里。',
    color: 'cream',
    date: '置顶',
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

// Simple in-memory per-IP rate limit: max 5 posts per 60 seconds
const rateMap = new Map()
function checkRateLimit(ip) {
  const now = Date.now()
  const windowMs = 60_000
  const list = (rateMap.get(ip) || []).filter(ts => now - ts < windowMs)
  if (list.length >= 5) return false
  list.push(now)
  rateMap.set(ip, list)
  if (rateMap.size > 500) {
    for (const [k, v] of rateMap.entries()) {
      if (!v.some(ts => now - ts < windowMs)) rateMap.delete(k)
    }
  }
  return true
}

function ensureDataDir() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

function loadNotes() {
  ensureDataDir()
  if (!fs.existsSync(DATA_FILE)) {
    saveNotes(DEFAULT_NOTES)
    return [...DEFAULT_NOTES]
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : [...DEFAULT_NOTES]
  } catch {
    return [...DEFAULT_NOTES]
  }
}

function saveNotes(list) {
  ensureDataDir()
  const tmp = `${DATA_FILE}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2), 'utf8')
  fs.renameSync(tmp, DATA_FILE)
}

function formatShanghaiDate() {
  const fmt = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: 'numeric',
    day: 'numeric',
  })
  return fmt.format(new Date()).replace('月', '/').replace('日', '')
}

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for']
  if (typeof xff === 'string' && xff.trim()) return xff.split(',')[0].trim()
  const xri = req.headers['x-real-ip']
  if (typeof xri === 'string' && xri.trim()) return xri.trim()
  return req.socket?.remoteAddress || 'unknown'
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

function readJsonBody(req, limitBytes = 8192) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', chunk => {
      size += chunk.length
      if (size > limitBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8')
        resolve(text ? JSON.parse(text) : {})
      } catch {
        reject(new Error('INVALID_JSON'))
      }
    })
    req.on('error', reject)
  })
}

let notes = loadNotes()

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const pathname = url.pathname

  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, count: notes.length })
  }

  if (req.method === 'GET' && pathname === '/api/notes') {
    return sendJson(res, 200, { notes })
  }

  if (req.method === 'POST' && pathname === '/api/notes') {
    const ip = getClientIp(req)
    if (!checkRateLimit(ip)) {
      return sendJson(res, 429, { error: '留言太快啦，请稍等一分钟再试~' })
    }
    let body
    try {
      body = await readJsonBody(req)
    } catch (err) {
      return sendJson(res, 400, { error: err.message === 'PAYLOAD_TOO_LARGE' ? '内容过长' : '请求格式错误' })
    }

    const rawMsg = typeof body.message === 'string' ? body.message.trim() : ''
    const rawName = typeof body.name === 'string' ? body.name.trim() : ''
    const rawColor = typeof body.color === 'string' ? body.color : 'cream'

    if (!rawMsg) {
      return sendJson(res, 400, { error: '请输入留言内容' })
    }

    const entry = {
      id: `note-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      name: (rawName || '匿名访客').slice(0, 20),
      message: rawMsg.slice(0, 140),
      color: ALLOWED_COLORS.has(rawColor) ? rawColor : 'cream',
      date: formatShanghaiDate(),
      tilt: Number(((Math.random() * 5) - 2.5).toFixed(1)),
    }

    notes.unshift(entry)
    if (notes.length > MAX_NOTES) notes = notes.slice(0, MAX_NOTES)
    try {
      saveNotes(notes)
    } catch (err) {
      console.error('Failed to persist notes:', err)
      return sendJson(res, 500, { error: '保存失败，请稍后重试' })
    }
    return sendJson(res, 201, { note: entry })
  }

  if (req.method === 'POST' && pathname === '/api/admin/verify') {
    if (!ADMIN_TOKEN) {
      return sendJson(res, 503, { error: '服务器尚未设置管理员密码' })
    }
    if (req.headers['x-admin-token'] !== ADMIN_TOKEN) {
      return sendJson(res, 403, { error: '管理密码错误' })
    }
    return sendJson(res, 200, { ok: true })
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/notes/')) {
    if (!ADMIN_TOKEN || req.headers['x-admin-token'] !== ADMIN_TOKEN) {
      return sendJson(res, 403, { error: '无权操作' })
    }
    const targetId = decodeURIComponent(pathname.slice('/api/notes/'.length))
    const before = notes.length
    notes = notes.filter(n => n.id !== targetId)
    if (notes.length === before) {
      return sendJson(res, 404, { error: '未找到该便签' })
    }
    saveNotes(notes)
    return sendJson(res, 200, { ok: true, remaining: notes.length })
  }

  return sendJson(res, 404, { error: 'Not Found' })
})

server.listen(PORT, HOST, () => {
  console.log(`Guestbook server listening on http://${HOST}:${PORT} (data: ${DATA_FILE}, notes: ${notes.length})`)
})
