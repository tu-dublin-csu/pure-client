import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { keywordGroupConfigurationsServiceConfig, invokeOperation } from './service-config'

export interface KeywordGroupConfigurationsServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class KeywordGroupConfigurationsService {
    private readonly basePath: string
    private readonly operations = keywordGroupConfigurationsServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: KeywordGroupConfigurationsServiceOptions = {}) {
        this.basePath = options.basePath ?? keywordGroupConfigurationsServiceConfig.basePath
    }
    /**
     * Create keyword group configuration
     *
     * Create keyword group configuration
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'keywordGroupConfiguration_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_create'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Get keyword group configuration
     *
     * Get keyword group configuration with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired keyword group configuration
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'keywordGroupConfiguration_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_get'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_get'>>(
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
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed source-system names for source identifier lookup
     *
     * Get a list of allowed source-system names (id-sources) that can be used as 'idSource' when calling GET /keyword-group-configurations/lookup.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLookupSourceIdNames(config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_getAllowedLookupSourceIdNames'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_getAllowedLookupSourceIdNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLookupSourceIdNames,
            { config }
        )
    }

    /**
     * A map of allowed relation types
     *
     * The map key is the target system name and the value is the list of possible values to assign to relation type. Apart from the allowed values here, relation type can also be set to null (see description of relationType on KeywordGroupConfiguration).
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedRelationTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_getAllowedRelationTypes'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_getAllowedRelationTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedRelationTypes,
            { config }
        )
    }

    /**
     * A list of allowed target system names
     *
     * Get a list of allowed target system names this keyword group configuration is associated with.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedTargetSystemNames(config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_getAllowedTargetSystemNames'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_getAllowedTargetSystemNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedTargetSystemNames,
            { config }
        )
    }

    /**
     * Lists all keyword group configurations
     *
     * Lists all keyword group configurations in the Pure instance.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned keyword group configurations per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from keywordGroupConfigurations_getOrderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'keywordGroupConfiguration_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_list'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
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
    async lock(uuid: OperationPathParams<'keywordGroupConfiguration_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_lock'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Look up keyword group configurations by identifier
     *
     * Returns a single keyword group configuration matching a specific identifier. Provide 'idSource' (the id-source name) and 'value' for primary/secondary source id lookup. Use GET /keyword-group-configurations/allowed-lookup-source-id-names to retrieve the valid id-source names.
     *
     * @param params Required query parameters: idSource - string. Id-source name. Must be one of the values returned by GET /keyword-group-configurations/allowed-lookup-source-id-names.; value - string. The identifier value to look up.
     * @param config Axios request configuration overrides.
     */
    async lookup(params?: OperationQuery<'keywordGroupConfiguration_lookup'>, config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_lookup'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_lookup'>>(
            this.client,
            this.basePath,
            this.operations.lookup,
            { query: params, config }
        )
    }

    /**
     * Delete keyword group configuration
     *
     * Delete keyword group configuration with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the keyword group configuration
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'keywordGroupConfiguration_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_delete'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_delete'>>(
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
    async unlock(uuid: OperationPathParams<'keywordGroupConfiguration_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'keywordGroupConfiguration_unlock'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update keyword group configuration
     *
     * Update keyword group configuration with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the keyword group configuration to update.
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'keywordGroupConfiguration_update'>['uuid'],
        body: OperationBody<'keywordGroupConfiguration_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'keywordGroupConfiguration_update'>> {
        return invokeOperation<OperationResponse<'keywordGroupConfiguration_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }
}
