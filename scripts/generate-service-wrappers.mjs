#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'

import { parse } from 'yaml'

const projectRoot = path.resolve('.')
const openApi = parse(fs.readFileSync(path.resolve(projectRoot, 'openapi/openapi.yaml'), 'utf8'))
const configContent = fs.readFileSync(path.resolve(projectRoot, 'src/services/service-config.ts'), 'utf8')

const operationsById = new Map()

for (const pathItem of Object.values(openApi.paths)) {
    const sharedParameters = Array.isArray(pathItem.parameters) ? pathItem.parameters : []

    for (const method of ['get', 'post', 'put', 'delete']) {
        const operation = pathItem[method]
        if (!operation?.operationId) continue

        operationsById.set(operation.operationId, {
            ...operation,
            method,
            parameters: [...sharedParameters, ...(operation.parameters ?? [])]
        })
    }
}

const configMatches = [...configContent.matchAll(
    /export const (\w+)ServiceConfig: ServiceConfig = \{\s*\n\s*basePath: '([^']+)',\s*\n\s*operations: \{([\s\S]*?)\n\x20{4}\}\n\}/g
)]

for (const [, serviceName, , configBlock] of configMatches) {
    const operations = [...configBlock.matchAll(
        /^\s{8}(\w+): \{\n\s{12}operationId: '([^']+)'/gm
    )].map(([, name, operationId]) => ({ name, operationId }))

    const fileName = serviceName.replace(/([A-Z])/g, '-$1').toLowerCase() + '.ts'
    const filePath = path.resolve(projectRoot, 'src/services', fileName)
    let existing = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : createServiceFile(serviceName)
    let changedImports = false

    if (!existing.includes("from './operation-types'")) {
        const withImports = existing.replace(
            /import \{[^\n]+\} from '.\/service-config'/,
            `import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse
} from './operation-types'
$&`
        )
        changedImports = withImports !== existing
        existing = withImports
    }

    for (const { name, operationId } of operations) {
        const synchronized = syncRequiredQueryParameter(existing, name, operationId)
        if (synchronized !== existing) changedImports = true
        existing = synchronized
    }

    const missing = operations.filter(({ name }) => !existing.includes(`this.operations.${name}`))

    if (missing.length === 0) {
        const pruned = normalizeEndOfFile(pruneOperationTypeImports(existing))
        if (changedImports || pruned !== existing) fs.writeFileSync(filePath, pruned)
        continue
    }

    const methods = missing.map(({ name, operationId }) => generateMethod(name, operationId)).join('\n\n')
    const closingIndex = existing.lastIndexOf('\n}')
    if (closingIndex === -1) throw new Error(`Cannot find class terminator in ${fileName}`)

    const updated = `${existing.slice(0, closingIndex)}\n${methods}${existing.slice(closingIndex)}`
    fs.writeFileSync(filePath, normalizeEndOfFile(pruneOperationTypeImports(updated)))
    console.log(`Added ${missing.length} generated operation methods to ${fileName}`)
}

function createServiceFile(serviceName) {
    const className = `${capitalize(serviceName)}Service`
    const configName = `${serviceName}ServiceConfig`

    return `import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse
} from './operation-types'
import { ${configName}, invokeOperation } from './service-config'

export interface ${className}Options {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class ${className} {
    private readonly basePath: string
    private readonly operations = ${configName}.operations

    constructor(private readonly client: PureClientLike, options: ${className}Options = {}) {
        this.basePath = options.basePath ?? ${configName}.basePath
    }
}
`
}

function generateMethod(name, operationId) {
    const operation = operationsById.get(operationId)
    if (!operation) throw new Error(`Operation ${operationId} is not present in the OpenAPI document`)

    const pathParameters = operation.parameters.filter((parameter) => parameter.in === 'path')
    const queryParameters = operation.parameters.filter((parameter) => parameter.in === 'query')
    const hasRequestBody = Boolean(operation.requestBody)
    const args = []
    const pathEntries = []

    for (const parameter of pathParameters) {
        const variableName = camelCase(parameter.name)
        args.push(`${variableName}: OperationPathParams<'${operationId}'>['${parameter.name}']`)
        pathEntries.push(`'${parameter.name}': ${variableName}`)
    }

    if (hasRequestBody) {
        const optional = operation.requestBody.required === false ? '?' : ''
        args.push(`body${optional}: OperationBody<'${operationId}'>`)
    }

    if (queryParameters.length > 0) {
        const optional = queryParameters.some((parameter) => parameter.required) ? '' : '?'
        args.push(`params${optional}: OperationQuery<'${operationId}'>`)
    }

    args.push('config?: AxiosRequestConfig')

    const invocation = []
    if (pathEntries.length > 0) invocation.push(`pathParams: { ${pathEntries.join(', ')} }`)
    if (hasRequestBody) invocation.push('body')
    if (queryParameters.length > 0) invocation.push('query: params')
    invocation.push('config')

    const formattedArgs = formatArguments(args)
    const docs = operation.deprecated
        ? `    /** @deprecated */\n`
        : ''

    return `${docs}    async ${name}(${formattedArgs}): Promise<OperationResponse<'${operationId}'>> {
        return invokeOperation<OperationResponse<'${operationId}'>>(
            this.client,
            this.basePath,
            this.operations.${name},
            { ${invocation.join(', ')} }
        )
    }`
}

function formatArguments(args) {
    if (args.length <= 2) return args.join(', ')
    return `\n${args.map((arg) => `        ${arg},`).join('\n')}\n    `
}

function camelCase(value) {
    return value.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1)
}

function pruneOperationTypeImports(content) {
    const importPattern = /import type \{\n((?:\x20{4}Operation(?:Body|PathParams|Query|Response),?\n)+)\} from '\.\/operation-types'\n/
    const match = importPattern.exec(content)
    if (!match) return content

    const remainingContent = content.slice(0, match.index) + content.slice(match.index + match[0].length)
    const usedTypes = [...match[1].matchAll(/Operation\w+/g)]
        .map(([typeName]) => typeName)
        .filter((typeName) => remainingContent.includes(typeName))
    const replacement = usedTypes.length > 0
        ? `import type {\n${usedTypes.map((typeName) => `    ${typeName},`).join('\n')}\n} from './operation-types'\n`
        : ''

    return content.replace(importPattern, replacement)
}

function normalizeEndOfFile(content) {
    return `${content.trimEnd()}\n`
}

function syncRequiredQueryParameter(content, name, operationId) {
    const operation = operationsById.get(operationId)
    if (!operation) return content

    const hasRequiredQuery = operation.parameters.some(
        (parameter) => parameter.in === 'query' && parameter.required
    )
    if (!hasRequiredQuery) return content

    const methodPattern = new RegExp(
        `(async ${name}\\b[\\s\\S]*?params)\\?:( OperationQuery<'${escapeRegExp(operationId)}'>)`
    )
    return content.replace(methodPattern, '$1:$2')
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
