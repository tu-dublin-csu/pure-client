import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { educationsServiceConfig, invokeOperation } from './service-config'

export interface EducationsServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class EducationsService {
    private readonly basePath: string
    private readonly operations = educationsServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: EducationsServiceOptions = {}) {
        this.basePath = options.basePath ?? educationsServiceConfig.basePath
    }
    /**
     * Create education
     *
     * Create education
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'education_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'education_create'>> {
        return invokeOperation<OperationResponse<'education_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Create note
     *
     * Create note and associate it with an education
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the education to add note to
     * @param body Required request body. The note to create
     * @param config Axios request configuration overrides.
     */
    async createNote(
        uuid: OperationPathParams<'education_createNote'>['uuid'],
        body: OperationBody<'education_createNote'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'education_createNote'>> {
        return invokeOperation<OperationResponse<'education_createNote'>>(
            this.client,
            this.basePath,
            this.operations.createNote,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Filter operation for educations
     *
     * Lists educations in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'education_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'education_filter'>> {
        return invokeOperation<OperationResponse<'education_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get education
     *
     * Get education with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired education
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'education_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'education_get'>> {
        return invokeOperation<OperationResponse<'education_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * A list of allowed funding classifications
     *
     * Get a list of allowed education types for property 'educationType' on educations
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedEducationTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'education_getAllowedEducationTypes'>> {
        return invokeOperation<OperationResponse<'education_getAllowedEducationTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedEducationTypes,
            { config }
        )
    }

    /**
     * A list of allowed classifications for the specified keyword group
     *
     * Get a list of allowed classifications that can be used when submitting a specified keyword group.
     *
     * @param id Path parameter "id" (integer (int64)). Pure id of the keyword group configuration
     * @param config Axios request configuration overrides.
     */
    async getAllowedKeywordGroupConfigurationClassifications(id: OperationPathParams<'education_getAllowedKeywordGroupConfigurationClassifications'>['id'], config?: AxiosRequestConfig): Promise<OperationResponse<'education_getAllowedKeywordGroupConfigurationClassifications'>> {
        return invokeOperation<OperationResponse<'education_getAllowedKeywordGroupConfigurationClassifications'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedKeywordGroupConfigurationClassifications,
            { pathParams: { 'id': id }, config }
        )
    }

    /**
     * A list of keyword group configurations
     *
     * Get a list of allowed keyword group configurations that can be used when submitting keyword groups.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedKeywordGroupConfigurations(config?: AxiosRequestConfig): Promise<OperationResponse<'education_getAllowedKeywordGroupConfigurations'>> {
        return invokeOperation<OperationResponse<'education_getAllowedKeywordGroupConfigurations'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedKeywordGroupConfigurations,
            { config }
        )
    }

    /**
     * A list of allowed link types
     *
     * Get a list of allowed link types that can be used for the 'links.linkType' attribute of education
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLinkTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'education_getAllowedLinkTypes'>> {
        return invokeOperation<OperationResponse<'education_getAllowedLinkTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLinkTypes,
            { config }
        )
    }

    /**
     * A list of allowed locales in localized strings
     *
     * Get a list of allowed locales that can be used when submitting localized string entities.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'education_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'education_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed source-system names for source identifier lookup
     *
     * Get a list of allowed source-system names (id-sources) that can be used as 'idSource' when calling GET /educations/lookup.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLookupSourceIdNames(config?: AxiosRequestConfig): Promise<OperationResponse<'education_getAllowedLookupSourceIdNames'>> {
        return invokeOperation<OperationResponse<'education_getAllowedLookupSourceIdNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLookupSourceIdNames,
            { config }
        )
    }

    /**
     * A list of allowed education types
     *
     * Get a list of allowed types that can be used for the 'type' attribute of education
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'education_getAllowedTypes'>> {
        return invokeOperation<OperationResponse<'education_getAllowedTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedTypes,
            { config }
        )
    }

    /**
     * Lists available orderings
     *
     * Lists all orderings available to the education endpoint. These values can be used by the order parameter.
     *
     * @param config Axios request configuration overrides.
     */
    async getOrderings(config?: AxiosRequestConfig): Promise<OperationResponse<'education_getOrderings'>> {
        return invokeOperation<OperationResponse<'education_getOrderings'>>(
            this.client,
            this.basePath,
            this.operations.getOrderings,
            { config }
        )
    }

    /**
     * Lists all educations
     *
     * Lists all educations in the Pure instance. If you need to filter the educations returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned educations per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /educations/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'education_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'education_list'>> {
        return invokeOperation<OperationResponse<'education_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * Lists all dependents to the education
     *
     * Lists all dependents to the education with the specified UUID. If the user does not have access to view all the dependent content, an authorization error will be thrown.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the education
     * @param params Optional query parameters: verbose - boolean. DEPRECATED - Parameter has no effect.
     * @param config Axios request configuration overrides.
     */
    async listDependents(
        uuid: OperationPathParams<'education_dependents'>['uuid'],
        params?: OperationQuery<'education_dependents'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'education_dependents'>> {
        return invokeOperation<OperationResponse<'education_dependents'>>(
            this.client,
            this.basePath,
            this.operations.listDependents,
            { pathParams: { 'uuid': uuid }, query: params, config }
        )
    }

    /**
     * Lists notes
     *
     * Lists notes associated with an education ordered by date (nulls last)
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the education to get notes for
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned notes per request; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start
     * @param config Axios request configuration overrides.
     */
    async listNotes(
        uuid: OperationPathParams<'education_listNotes'>['uuid'],
        params?: OperationQuery<'education_listNotes'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'education_listNotes'>> {
        return invokeOperation<OperationResponse<'education_listNotes'>>(
            this.client,
            this.basePath,
            this.operations.listNotes,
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
    async lock(uuid: OperationPathParams<'education_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'education_lock'>> {
        return invokeOperation<OperationResponse<'education_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Look up educations by identifier
     *
     * Returns a single education matching a specific identifier. Provide 'idSource' (the id-source name) and 'value' for primary/secondary source id lookup. Use GET /educations/allowed-lookup-source-id-names to retrieve the valid id-source names.
     *
     * @param params Required query parameters: idSource - string. Id-source name. Must be one of the values returned by GET /educations/allowed-lookup-source-id-names.; value - string. The identifier value to look up.
     * @param config Axios request configuration overrides.
     */
    async lookup(params?: OperationQuery<'education_lookup'>, config?: AxiosRequestConfig): Promise<OperationResponse<'education_lookup'>> {
        return invokeOperation<OperationResponse<'education_lookup'>>(
            this.client,
            this.basePath,
            this.operations.lookup,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for education
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists educations in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'education_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'education_query'>> {
        return invokeOperation<OperationResponse<'education_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete education
     *
     * Delete education with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the education
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'education_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'education_delete'>> {
        return invokeOperation<OperationResponse<'education_delete'>>(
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
    async unlock(uuid: OperationPathParams<'education_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'education_unlock'>> {
        return invokeOperation<OperationResponse<'education_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update education
     *
     * Update education with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the education to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'education_update'>['uuid'],
        body: OperationBody<'education_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'education_update'>> {
        return invokeOperation<OperationResponse<'education_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }
}
