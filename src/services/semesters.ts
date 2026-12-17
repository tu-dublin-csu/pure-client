import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { semestersServiceConfig, invokeOperation } from './service-config'

export interface SemestersServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class SemestersService {
    private readonly basePath: string
    private readonly operations = semestersServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: SemestersServiceOptions = {}) {
        this.basePath = options.basePath ?? semestersServiceConfig.basePath
    }
    /**
     * Create semester
     *
     * Create semester
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'semester_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'semester_create'>> {
        return invokeOperation<OperationResponse<'semester_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Filter operation for semesters
     *
     * Lists semesters in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'semester_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'semester_filter'>> {
        return invokeOperation<OperationResponse<'semester_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get semester
     *
     * Get semester with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired semester
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'semester_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'semester_get'>> {
        return invokeOperation<OperationResponse<'semester_get'>>(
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
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'semester_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'semester_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed source-system names for source identifier lookup
     *
     * Get a list of allowed source-system names (id-sources) that can be used as 'idSource' when calling GET /semesters/lookup.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLookupSourceIdNames(config?: AxiosRequestConfig): Promise<OperationResponse<'semester_getAllowedLookupSourceIdNames'>> {
        return invokeOperation<OperationResponse<'semester_getAllowedLookupSourceIdNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLookupSourceIdNames,
            { config }
        )
    }

    /**
     * Lists available orderings
     *
     * Lists all orderings available to the semester endpoint. These values can be used by the order parameter.
     *
     * @param config Axios request configuration overrides.
     */
    async getOrderings(config?: AxiosRequestConfig): Promise<OperationResponse<'semester_getOrderings'>> {
        return invokeOperation<OperationResponse<'semester_getOrderings'>>(
            this.client,
            this.basePath,
            this.operations.getOrderings,
            { config }
        )
    }

    /**
     * Lists all semesters
     *
     * Lists all semesters in the Pure instance. If you need to filter the semesters returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned semesters per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /semesters/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'semester_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'semester_list'>> {
        return invokeOperation<OperationResponse<'semester_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * Lists all dependents to the semester
     *
     * Lists all dependents to the semester with the specified UUID. If the user does not have access to view all the dependent content, an authorization error will be thrown.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the semester
     * @param params Optional query parameters: verbose - boolean. DEPRECATED - Parameter has no effect.
     * @param config Axios request configuration overrides.
     */
    async listDependents(
        uuid: OperationPathParams<'semester_dependents'>['uuid'],
        params?: OperationQuery<'semester_dependents'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'semester_dependents'>> {
        return invokeOperation<OperationResponse<'semester_dependents'>>(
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
    async lock(uuid: OperationPathParams<'semester_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'semester_lock'>> {
        return invokeOperation<OperationResponse<'semester_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Look up semesters by identifier
     *
     * Returns a single semester matching a specific identifier. Provide 'idSource' (the id-source name) and 'value' for primary/secondary source id lookup. Use GET /semesters/allowed-lookup-source-id-names to retrieve the valid id-source names.
     *
     * @param params Required query parameters: idSource - string. Id-source name. Must be one of the values returned by GET /semesters/allowed-lookup-source-id-names.; value - string. The identifier value to look up.
     * @param config Axios request configuration overrides.
     */
    async lookup(params?: OperationQuery<'semester_lookup'>, config?: AxiosRequestConfig): Promise<OperationResponse<'semester_lookup'>> {
        return invokeOperation<OperationResponse<'semester_lookup'>>(
            this.client,
            this.basePath,
            this.operations.lookup,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for semester
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists semesters in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'semester_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'semester_query'>> {
        return invokeOperation<OperationResponse<'semester_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete semester
     *
     * Delete semester with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the semester
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'semester_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'semester_delete'>> {
        return invokeOperation<OperationResponse<'semester_delete'>>(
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
    async unlock(uuid: OperationPathParams<'semester_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'semester_unlock'>> {
        return invokeOperation<OperationResponse<'semester_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update semester
     *
     * Update semester with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the semester to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'semester_update'>['uuid'],
        body: OperationBody<'semester_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'semester_update'>> {
        return invokeOperation<OperationResponse<'semester_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }
}
