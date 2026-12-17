import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { fingerprintsServiceConfig, invokeOperation } from './service-config'

export interface FingerprintsServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class FingerprintsService {
    private readonly basePath: string
    private readonly operations = fingerprintsServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: FingerprintsServiceOptions = {}) {
        this.basePath = options.basePath ?? fingerprintsServiceConfig.basePath
    }
    /**
     * Filter operation for fingerprints
     *
     * Lists fingerprints in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'fingerprint_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'fingerprint_filter'>> {
        return invokeOperation<OperationResponse<'fingerprint_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get fingerprint
     *
     * Get fingerprint with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired fingerprint
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'fingerprint_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'fingerprint_get'>> {
        return invokeOperation<OperationResponse<'fingerprint_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Lists all fingerprints
     *
     * Lists all fingerprints in the Pure instance. If you need to filter the fingerprints returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned fingerprints per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'fingerprint_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'fingerprint_list'>> {
        return invokeOperation<OperationResponse<'fingerprint_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for fingerprints
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists fingerprints in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, a JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'fingerprint_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'fingerprint_query'>> {
        return invokeOperation<OperationResponse<'fingerprint_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }
}
