/**
 * Host half of dsh-preset-console.
 *
 * 中文：dsh-preset-console 的宿主端。它读取 <DSH_HOME>/preset-console/presets.json，
 * 把其中保存的用户预注册进 Agent 预设注册表，并通过 owner 专用的 Connection Fetch
 * 路由向 Web 设置页提供模板、技能清单和保存/删除操作。
 */

import { PresetConsole, PresetConsoleError } from './console.js'

export const name = 'preset-console'
export const inject = ['agentPresets']

const API_PREFIX = '/api/preset-console'
const MAX_BODY_BYTES = 4 * 1024 * 1024

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

function errorStatus(error) {
  if (error instanceof PresetConsoleError) return error.status
  if (typeof error === 'object' && error !== null && error.code === 'agent-preset/not-found') return 404
  if (/Duplicate agent preset|already exists/u.test(errorMessage(error))) return 409
  return 500
}

async function readJson(request) {
  const header = request.headers.get('content-type') ?? ''
  if (!header.toLowerCase().includes('application/json')) {
    throw new PresetConsoleError(415, '请求必须使用 application/json')
  }
  const text = await request.text()
  if (Buffer.byteLength(text, 'utf8') > MAX_BODY_BYTES) {
    throw new PresetConsoleError(413, `请求体不能超过 ${MAX_BODY_BYTES / 1024 / 1024} MB`)
  }
  try {
    return JSON.parse(text)
  } catch {
    throw new PresetConsoleError(400, '请求体不是有效 JSON')
  }
}

/**
 * Build one JSON Fetch handler that keeps preset-console errors as HTTP status.
 * @param {() => Promise<unknown>} run Handler body.
 * @param {any} logger Optional host logger for unexpected failures.
 * @returns {(request: Request) => Promise<Response>} Fetch handler.
 */
function handle(run, logger) {
  return async (request) => {
    try {
      const value = await run(request)
      return json({ ok: true, ...value })
    } catch (error) {
      const status = errorStatus(error)
      if (status === 500) logger?.error?.(error)
      return json({ ok: false, error: errorMessage(error) }, status)
    }
  }
}

/**
 * Mount the host plugin.
 * @param {any} ctx Host Cordis context.
 */
export async function apply(ctx) {
  const presetConsole = new PresetConsole(ctx)
  const logger = ctx.logger
  ctx.effect(() => () => presetConsole.dispose(), 'preset-console: preset registrations')

  ctx.inject(['connection'], (scope) => {
    const routes = [
      {
        path: `${API_PREFIX}/state`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: handle(async () => {
          const state = await presetConsole.state()
          return state
        }, logger),
      },
      {
        path: `${API_PREFIX}/template`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: handle(async (request) => {
          const id = new URL(request.url).searchParams.get('id') ?? ''
          return { template: await presetConsole.template(id) }
        }, logger),
      },
      {
        path: `${API_PREFIX}/skills`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: handle(async (request) => {
          const id = new URL(request.url).searchParams.get('id') ?? ''
          return { skills: await presetConsole.skills(id) }
        }, logger),
      },
      {
        path: `${API_PREFIX}/inventory`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: handle(async () => ({
          inventory: await presetConsole.inventory(),
        }), logger),
      },
      {
        path: `${API_PREFIX}/tools`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: handle(async (request) => {
          const id = new URL(request.url).searchParams.get('id') ?? ''
          return { tools: await presetConsole.tools(id) }
        }, logger),
      },
      {
        path: `${API_PREFIX}/plugin-schema`,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: handle(async (request) => {
          const name = new URL(request.url).searchParams.get('name') ?? ''
          return { schema: await presetConsole.pluginSchema(name) }
        }, logger),
      },
      {
        path: `${API_PREFIX}/save`,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: handle(async (request) => {
          const body = await readJson(request)
          if (typeof body !== 'object' || body === null || Array.isArray(body)) {
            throw new PresetConsoleError(400, '请求体必须是对象')
          }
          const preset = await presetConsole.addOrUpdate(body.preset, body.create === true)
          return { preset }
        }, logger),
      },
      {
        path: `${API_PREFIX}/delete`,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: handle(async (request) => {
          const body = await readJson(request)
          if (typeof body !== 'object' || body === null || Array.isArray(body)) {
            throw new PresetConsoleError(400, '请求体必须是对象')
          }
          await presetConsole.delete(body.id)
          return {}
        }, logger),
      },
      {
        path: `${API_PREFIX}/apply-live`,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: handle(async (request) => {
          const body = await readJson(request)
          if (typeof body !== 'object' || body === null || Array.isArray(body)) {
            throw new PresetConsoleError(400, '请求体必须是对象')
          }
          return presetConsole.applyLive(body)
        }, logger),
      },
    ]
    for (const route of routes) {
      scope.effect(() => scope.connection.fetch.register(route), `preset-console: ${route.path}`)
    }
  })

  await presetConsole.init()
  ctx.provide('agentToolPolicy', {
    denies(agent, name) {
      return presetConsole.deniesAgentTool(agent, name)
    },
  })
}
