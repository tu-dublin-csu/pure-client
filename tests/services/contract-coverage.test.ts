import fs from 'fs'
import path from 'path'

import { parse } from 'yaml'

import { operationMetadata, type OperationMetadata } from '../../src/generated/operation-map'
import type { PersonsService } from '../../src/services/persons'
import { serviceConfigRegistry } from '../../src/services/service-config'
import type { OperationQuery, OperationResponse } from '../../src/services/operation-types'

type OpenApiOperation = {
    operationId?: string
}

describe('OpenAPI contract coverage', () => {
    const root = path.resolve(__dirname, '../..')
    const openApi = parse(fs.readFileSync(path.join(root, 'openapi/openapi.yaml'), 'utf8')) as {
        paths: Record<string, Record<string, OpenApiOperation>>
    }

    it('maps every operation to its exact HTTP method and path', () => {
        for (const [absolutePath, pathItem] of Object.entries(openApi.paths)) {
            for (const [method, operation] of Object.entries(pathItem)) {
                if (!['get', 'post', 'put', 'delete'].includes(method) || !operation.operationId) {
                    continue
                }

                const metadata = operationMetadata[operation.operationId as keyof typeof operationMetadata]
                const [baseSegment, ...remainingSegments] = absolutePath.split('/').filter(Boolean)

                expect(metadata).toBeDefined()
                expect(metadata.method).toBe(method)
                expect(metadata.basePath).toBe(`/${baseSegment}`)
                expect((metadata as OperationMetadata).path).toBe(
                    remainingSegments.length ? `/${remainingSegments.join('/')}` : undefined
                )
            }
        }
    })

    it('derives success response types from generated operation status keys', () => {
        type IsNever<Value> = [Value] extends [never] ? true : false
        const responseIsNever: IsNever<OperationResponse<'activity_list'>> = false

        expect(responseIsNever).toBe(false)
    })

    it('preserves optional query objects and default-only upload responses', () => {
        const changeQuery: OperationQuery<'changes_getChanges'> = { size: 1 }
        type IsNever<Value> = [Value] extends [never] ? true : false
        const uploadResponseIsNever: IsNever<OperationResponse<'course_fileUploads'>> = false

        expect(changeQuery.size).toBe(1)
        expect(uploadResponseIsNever).toBe(false)
    })

    it('requires query parameters mandated by the contract', () => {
        type LookupArgument = Parameters<PersonsService['lookup']>[0]
        type LookupParams = NonNullable<LookupArgument>
        type HasRequiredIdSource = LookupParams extends { idSource: infer IdSource }
            ? undefined extends IdSource
                ? false
                : true
            : false
        type ArgumentIsRequired = undefined extends LookupArgument ? false : true
        const lookupHasRequiredIdSource: HasRequiredIdSource & ArgumentIsRequired = true

        expect(lookupHasRequiredIdSource).toBe(true)
    })

    it('exposes every configured operation through a service method', () => {
        const configuredOperationIds = new Set<string>()

        for (const [serviceName, config] of Object.entries(serviceConfigRegistry)) {
            for (const { operationId, path: configuredPath } of Object.values(config.operations)) {
                const metadata = operationMetadata[operationId] as OperationMetadata

                configuredOperationIds.add(operationId)
                expect(config.basePath).toBe(metadata.basePath)
                expect(configuredPath).toBe(metadata.path)
            }

            const fileName = serviceName.replace(/([A-Z])/g, '-$1').toLowerCase() + '.ts'
            const serviceSource = fs.readFileSync(path.join(root, 'src/services', fileName), 'utf8')

            for (const operationName of Object.keys(config.operations)) {
                expect(serviceSource).toContain(`this.operations.${operationName}`)
            }
        }

        expect([...configuredOperationIds].sort()).toEqual(Object.keys(operationMetadata).sort())
    })
})
