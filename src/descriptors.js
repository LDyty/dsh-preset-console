/**
 * Read-only descriptors for plugin Config schemas and model tool parameters.
 *
 * 中文：把 DSH 插件声明的 Schemastery Config 和模型工具 JSON Schema 描述成
 * 设置页可以显示的扁平字段列表。这里只读取元数据，不执行校验器或转换回调。
 */

/** Whether a value is a plain object. */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Whether a value survives a JSON round trip without changing kind. */
function isJsonValue(value, depth = 0) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return true
  if (typeof value === 'number') return Number.isFinite(value)
  if (Array.isArray(value)) return depth < 12 && value.every(item => isJsonValue(item, depth + 1))
  if (isRecord(value)) {
    return depth < 12 && Object.values(value).every(item => isJsonValue(item, depth + 1))
  }
  return false
}

function isSchemaLike(value) {
  return value !== null && (typeof value === 'object' || typeof value === 'function')
}

function metaOf(schema) {
  return isRecord(schema.meta) ? schema.meta : {}
}

function schemaType(schema) {
  return typeof schema.type === 'string' ? schema.type : 'unknown'
}

/** Literal values offered by a union of Schemastery const schemas. */
function unionOptions(schema) {
  if (!Array.isArray(schema.list)) return undefined
  const options = []
  for (const member of schema.list) {
    if (!isSchemaLike(member) || member.type !== 'const' || !Object.hasOwn(member, 'value')) return undefined
    if (!isJsonValue(member.value)) return undefined
    options.push(member.value)
  }
  return options
}

/**
 * Flatten a Schemastery object schema into editable leaf fields.
 * Nested objects become dot paths; enums expose their literal options.
 * @param {unknown} schema Candidate plugin `Config` schema.
 * @returns {{supported:boolean, fields:Array<Record<string, unknown>>}} Descriptor or unsupported marker.
 */
export function describeConfigFields(schema) {
  if (!isSchemaLike(schema) || typeof schema.type !== 'string') return { supported: false, fields: [] }
  if (schema.type !== 'object' || !isRecord(schema.dict)) return { supported: true, fields: [] }
  const fields = []
  const visit = (dict, prefix, ancestors, depth) => {
    if (depth > 8 || !isRecord(dict)) return
    for (const [key, child] of Object.entries(dict)) {
      if (!isSchemaLike(child)) continue
      const path = [...prefix, key]
      if (child.type === 'object' && isRecord(child.dict) && Object.keys(child.dict).length > 0) {
        if (ancestors.includes(child)) continue
        visit(child.dict, path, [...ancestors, child], depth + 1)
        continue
      }
      const meta = metaOf(child)
      const type = schemaType(child)
      const options = type === 'union' ? unionOptions(child) : type === 'const' && Object.hasOwn(child, 'value') ? [child.value] : undefined
      const field = {
        path,
        name: path.join('.'),
        type: options !== undefined ? 'enum' : type,
        ...(options === undefined ? {} : { options: options.filter(isJsonValue) }),
        ...(meta.required === true ? { required: true } : {}),
        ...(isJsonValue(meta.default) ? { default: meta.default } : {}),
        ...(typeof meta.description === 'string' && meta.description.length > 0 ? { description: meta.description } : {}),
        ...(typeof meta.min === 'number' ? { min: meta.min } : {}),
        ...(typeof meta.max === 'number' ? { max: meta.max } : {}),
        ...(typeof meta.step === 'number' ? { step: meta.step } : {}),
      }
      fields.push(field)
    }
  }
  visit(schema.dict, [], [schema], 0)
  return { supported: true, fields }
}

function jsonSchemaType(schema) {
  if (!isRecord(schema)) return 'unknown'
  if (typeof schema.type === 'string') return schema.type
  if (Array.isArray(schema.type)) return schema.type.filter(item => typeof item === 'string').join(' | ') || 'unknown'
  if (Array.isArray(schema.enum)) return 'enum'
  if (Array.isArray(schema.oneOf) || Array.isArray(schema.anyOf)) return 'union'
  return 'unknown'
}

/**
 * Summarize the parameter object of a model tool schema for display.
 * @param {unknown} parameters Tool JSON Schema.
 * @returns {Array<Record<string, unknown>>} One row per top-level parameter.
 */
export function summarizeToolParameters(parameters) {
  if (!isRecord(parameters) || !isRecord(parameters.properties)) return []
  const required = new Set(Array.isArray(parameters.required)
    ? parameters.required.filter(name => typeof name === 'string')
    : [])
  const rows = []
  for (const [name, property] of Object.entries(parameters.properties)) {
    if (!isRecord(property)) continue
    const enumValues = Array.isArray(property.enum) ? property.enum.filter(isJsonValue) : undefined
    rows.push({
      name,
      type: jsonSchemaType(property),
      ...(required.has(name) ? { required: true } : {}),
      ...(typeof property.description === 'string' && property.description.length > 0 ? { description: property.description } : {}),
      ...(enumValues !== undefined ? { options: enumValues } : {}),
      ...(isJsonValue(property.default) ? { default: property.default } : {}),
    })
  }
  return rows
}

/** Re-export for tests without exposing it in the client bundle. */
export { isJsonValue }
