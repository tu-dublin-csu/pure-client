import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { specializationsServiceConfig, invokeOperation } from './service-config'

export interface SpecializationsServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class SpecializationsService {
    private readonly basePath: string
    private readonly operations = specializationsServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: SpecializationsServiceOptions = {}) {
        this.basePath = options.basePath ?? specializationsServiceConfig.basePath
    }
    /**
     * Create specialization
     *
     * Create specialization
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'specialization_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_create'>> {
        return invokeOperation<OperationResponse<'specialization_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Filter operation for specializations
     *
     * Lists specializations in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'specialization_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_filter'>> {
        return invokeOperation<OperationResponse<'specialization_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get specialization
     *
     * Get specialization with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired specialization
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'specialization_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_get'>> {
        return invokeOperation<OperationResponse<'specialization_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * A list of allowed locales in localized strings
     *
     * Get a list of allowed locales that can be used when submitting localized string entities.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'specialization_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed source-system names for source identifier lookup
     *
     * Get a list of allowed source-system names (id-sources) that can be used as 'idSource' when calling GET /specializations/lookup.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLookupSourceIdNames(config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_getAllowedLookupSourceIdNames'>> {
        return invokeOperation<OperationResponse<'specialization_getAllowedLookupSourceIdNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLookupSourceIdNames,
            { config }
        )
    }

    /**
     * Lists available orderings
     *
     * Lists all orderings available to the specialization endpoint. These values can be used by the order parameter.
     *
     * @param config Axios request configuration overrides.
     */
    async getOrderings(config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_getOrderings'>> {
        return invokeOperation<OperationResponse<'specialization_getOrderings'>>(
            this.client,
            this.basePath,
            this.operations.getOrderings,
            { config }
        )
    }

    /**
     * Lists all specializations
     *
     * Lists all specializations in the Pure instance. If you need to filter the specializations returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned specializations per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /specializations/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'specialization_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_list'>> {
        return invokeOperation<OperationResponse<'specialization_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * Lists all dependents to the specialization
     *
     * Lists all dependents to the specialization with the specified UUID. If the user does not have access to view all the dependent content, an authorization error will be thrown.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the specialization
     * @param params Optional query parameters: verbose - boolean. DEPRECATED - Parameter has no effect.
     * @param config Axios request configuration overrides.
     */
    async listDependents(
        uuid: OperationPathParams<'specialization_dependents'>['uuid'],
        params?: OperationQuery<'specialization_dependents'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'specialization_dependents'>> {
        return invokeOperation<OperationResponse<'specialization_dependents'>>(
            this.client,
            this.basePath,
            this.operations.listDependents,
            { pathParams: { 'uuid': uuid }, query: params, config }
        )
    }

    /**
     * Lock the content
     *
     * Mark the content as external (used when content contains synchronised data). This has no effect on interactions with the content through the API.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the content to lock
     * @param config Axios request configuration overrides.
     */
    async lock(uuid: OperationPathParams<'specialization_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_lock'>> {
        return invokeOperation<OperationResponse<'specialization_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Look up specializations by identifier
     *
     * Returns a single specialization matching a specific identifier. Provide 'idSource' (the id-source name) and 'value' for primary/secondary source id lookup. Use GET /specializations/allowed-lookup-source-id-names to retrieve the valid id-source names.
     *
     * @param params Required query parameters: idSource - string. Id-source name. Must be one of the values returned by GET /specializations/allowed-lookup-source-id-names.; value - string. The identifier value to look up.
     * @param config Axios request configuration overrides.
     */
    async lookup(params?: OperationQuery<'specialization_lookup'>, config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_lookup'>> {
        return invokeOperation<OperationResponse<'specialization_lookup'>>(
            this.client,
            this.basePath,
            this.operations.lookup,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for specialization
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists specializations in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'specialization_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_query'>> {
        return invokeOperation<OperationResponse<'specialization_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete specialization
     *
     * Delete specialization with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the specialization
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'specialization_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_delete'>> {
        return invokeOperation<OperationResponse<'specialization_delete'>>(
            this.client,
            this.basePath,
            this.operations.remove,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Unlock the content
     *
     * Remove the external mark on the content (used when content contains synchronised data). This has no effect on interactions with the content through the API.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the content to unlock
     * @param config Axios request configuration overrides.
     */
    async unlock(uuid: OperationPathParams<'specialization_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'specialization_unlock'>> {
        return invokeOperation<OperationResponse<'specialization_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update specialization
     *
     * Update specialization with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the specialization to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'specialization_update'>['uuid'],
        body: OperationBody<'specialization_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'specialization_update'>> {
        return invokeOperation<OperationResponse<'specialization_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }
}
