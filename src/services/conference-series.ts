import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { conferenceSeriesServiceConfig, invokeOperation } from './service-config'

export interface ConferenceSeriesServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class ConferenceSeriesService {
    private readonly basePath: string
    private readonly operations = conferenceSeriesServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: ConferenceSeriesServiceOptions = {}) {
        this.basePath = options.basePath ?? conferenceSeriesServiceConfig.basePath
    }
    /**
     * Create conference series
     *
     * Create conference series
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'conferenceSeries_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_create'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Create note
     *
     * Create note and associate it with a conferenceSeries
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the conferenceSeries to add note to
     * @param body Required request body. The note to create
     * @param config Axios request configuration overrides.
     */
    async createNote(
        uuid: OperationPathParams<'conferenceSeries_createNote'>['uuid'],
        body: OperationBody<'conferenceSeries_createNote'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'conferenceSeries_createNote'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_createNote'>>(
            this.client,
            this.basePath,
            this.operations.createNote,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Filter operation for conference series
     *
     * Lists conference series in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'conferenceSeries_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_filter'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get conference series
     *
     * Get conference series with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired conference series
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'conferenceSeries_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_get'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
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
    async getAllowedKeywordGroupConfigurationClassifications(id: OperationPathParams<'conferenceSeries_getAllowedKeywordGroupConfigurationClassifications'>['id'], config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_getAllowedKeywordGroupConfigurationClassifications'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_getAllowedKeywordGroupConfigurationClassifications'>>(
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
    async getAllowedKeywordGroupConfigurations(config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_getAllowedKeywordGroupConfigurations'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_getAllowedKeywordGroupConfigurations'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedKeywordGroupConfigurations,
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
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed source-system names for source identifier lookup
     *
     * Get a list of allowed source-system names (id-sources) that can be used as 'idSource' when calling GET /conference-series/lookup.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLookupSourceIdNames(config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_getAllowedLookupSourceIdNames'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_getAllowedLookupSourceIdNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLookupSourceIdNames,
            { config }
        )
    }

    /**
     * A list of allowed metric collections
     *
     * Get a list of metric collections allowed on conference series
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedMetricCollections(config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_getAllowedMetricCollections'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_getAllowedMetricCollections'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedMetricCollections,
            { config }
        )
    }

    /**
     * A list of allowed classifications for the type property
     *
     * Get a list of classifications that can be used when submitting a type.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_getAllowedTypes'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_getAllowedTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedTypes,
            { config }
        )
    }

    /**
     * Lists available orderings
     *
     * Lists all orderings available to the conference series endpoint. These values can be used by the order parameter when listing conference series.
     *
     * @param config Axios request configuration overrides.
     */
    async getOrderings(config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_getOrderings'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_getOrderings'>>(
            this.client,
            this.basePath,
            this.operations.getOrderings,
            { config }
        )
    }

    /**
     * Lists all conference series
     *
     * Lists all conference series in the Pure instance. If you need to filter the conference series returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned conference series per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /conference-series/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'conferenceSeries_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_list'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * Lists all dependents to the conference series
     *
     * Lists all dependents to the conference series with the specified UUID. If the user does not have access to view all the dependent content, an authorization error will be thrown.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the conference series
     * @param config Axios request configuration overrides.
     */
    async listDependents(uuid: OperationPathParams<'conferenceSeries_dependents'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_dependents'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_dependents'>>(
            this.client,
            this.basePath,
            this.operations.listDependents,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Lists metrics with collection id
     *
     * Lists metrics from a specific metrics collection that associated with a conference series.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the conference series to get metrics for
     * @param collectionId Path parameter "collection-id" (string, pattern .+). ID of the metrics collection to get metrics for
     * @param config Axios request configuration overrides.
     */
    async listMetricsFromCollection(
        uuid: OperationPathParams<'conferenceSeries_listMetricsFromCollection'>['uuid'],
        collectionId: OperationPathParams<'conferenceSeries_listMetricsFromCollection'>['collection-id'],
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'conferenceSeries_listMetricsFromCollection'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_listMetricsFromCollection'>>(
            this.client,
            this.basePath,
            this.operations.listMetricsFromCollection,
            { pathParams: { 'uuid': uuid, 'collection-id': collectionId }, config }
        )
    }

    /**
     * Lists notes
     *
     * Lists notes associated with a conferenceSeries ordered by date (nulls last)
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the conferenceSeries to get notes for
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned notes per request; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start
     * @param config Axios request configuration overrides.
     */
    async listNotes(
        uuid: OperationPathParams<'conferenceSeries_listNotes'>['uuid'],
        params?: OperationQuery<'conferenceSeries_listNotes'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'conferenceSeries_listNotes'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_listNotes'>>(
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
    async lock(uuid: OperationPathParams<'conferenceSeries_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_lock'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Look up conference series by identifier
     *
     * Returns a single conference series matching a specific identifier. Provide 'idSource' (the id-source name) and 'value' for primary/secondary source id lookup. Use GET /conference-series/allowed-lookup-source-id-names to retrieve the valid id-source names.
     *
     * @param params Required query parameters: idSource - string. Id-source name. Must be one of the values returned by GET /conference-series/allowed-lookup-source-id-names.; value - string. The identifier value to look up.
     * @param config Axios request configuration overrides.
     */
    async lookup(params?: OperationQuery<'conferenceSeries_lookup'>, config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_lookup'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_lookup'>>(
            this.client,
            this.basePath,
            this.operations.lookup,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for conference series
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists conference series in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'conferenceSeries_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_query'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete conference series
     *
     * Delete conference series with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the conference series
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'conferenceSeries_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_delete'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_delete'>>(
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
    async unlock(uuid: OperationPathParams<'conferenceSeries_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'conferenceSeries_unlock'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update conference series
     *
     * Update conference series with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the conference series to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'conferenceSeries_update'>['uuid'],
        body: OperationBody<'conferenceSeries_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'conferenceSeries_update'>> {
        return invokeOperation<OperationResponse<'conferenceSeries_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }
}
