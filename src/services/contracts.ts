import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { contractsServiceConfig, invokeOperation } from './service-config'

export interface ContractsServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class ContractsService {
    private readonly basePath: string
    private readonly operations = contractsServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: ContractsServiceOptions = {}) {
        this.basePath = options.basePath ?? contractsServiceConfig.basePath
    }
    /**
     * Create contract
     *
     * Create contract
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'contract_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'contract_create'>> {
        return invokeOperation<OperationResponse<'contract_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Create note
     *
     * Create note and associate it with a student thesis
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student thesis to add note to
     * @param body Required request body. The note to create
     * @param config Axios request configuration overrides.
     */
    async createNote(
        uuid: OperationPathParams<'contract_createNote'>['uuid'],
        body: OperationBody<'contract_createNote'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'contract_createNote'>> {
        return invokeOperation<OperationResponse<'contract_createNote'>>(
            this.client,
            this.basePath,
            this.operations.createNote,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Filter operation for contracts
     *
     * Lists contracts in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'contract_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'contract_filter'>> {
        return invokeOperation<OperationResponse<'contract_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get contract
     *
     * Get contract with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired contract
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'contract_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'contract_get'>> {
        return invokeOperation<OperationResponse<'contract_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * A list of allowed classified identifier types
     *
     * Get a list of allowed classified identifier types that can be used for the 'identifiers.type' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedClassifiedIdentifierTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedClassifiedIdentifierTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedClassifiedIdentifierTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedClassifiedIdentifierTypes,
            { config }
        )
    }

    /**
     * A list of allowed contract collaborator types
     *
     * Get a list of allowed collaborator types that can be used for the 'type' attribute of contracts.collaborators
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCollaboratorTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedCollaboratorTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedCollaboratorTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCollaboratorTypes,
            { config }
        )
    }

    /**
     * A list of allowed description types
     *
     * Get a list of classifications that can be used when submitting a description.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedDescriptionTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedDescriptionTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedDescriptionTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedDescriptionTypes,
            { config }
        )
    }

    /**
     * A list of allowed document licenses
     *
     * Get a list of allowed license types for documents on activities
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedDocumentLicenses(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedDocumentLicenses'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedDocumentLicenses'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedDocumentLicenses,
            { config }
        )
    }

    /**
     * A list of allowed document types
     *
     * Get a list of allowed license types that can be used for the 'documents.type' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedDocumentTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedDocumentTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedDocumentTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedDocumentTypes,
            { config }
        )
    }

    /**
     * A list of allowed document version types
     *
     * Get a list of allowed version types for documents on contract
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedDocumentVersionTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedDocumentVersionTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedDocumentVersionTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedDocumentVersionTypes,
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
    async getAllowedKeywordGroupConfigurationClassifications(id: OperationPathParams<'contract_getAllowedKeywordGroupConfigurationClassifications'>['id'], config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedKeywordGroupConfigurationClassifications'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedKeywordGroupConfigurationClassifications'>>(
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
    async getAllowedKeywordGroupConfigurations(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedKeywordGroupConfigurations'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedKeywordGroupConfigurations'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedKeywordGroupConfigurations,
            { config }
        )
    }

    /**
     * A list of allowed link types
     *
     * Get a list of allowed link types that can be used for the 'links.linkType' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLinkTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedLinkTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedLinkTypes'>>(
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
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed source-system names for source identifier lookup
     *
     * Get a list of allowed source-system names (id-sources) that can be used as 'idSource' when calling GET /contracts/lookup.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLookupSourceIdNames(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedLookupSourceIdNames'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedLookupSourceIdNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLookupSourceIdNames,
            { config }
        )
    }

    /**
     * A list of allowed nature types
     *
     * Get a list of allowed nature types that can be used for the 'natureTypes' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedNatureTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedNatureTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedNatureTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedNatureTypes,
            { config }
        )
    }

    /**
     * A list of allowed person roles
     *
     * Get a list of allowed person roles that can be used for the 'persons.role' attribute of the contract.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedPersonsRoles(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedPersonsRoles'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedPersonsRoles'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedPersonsRoles,
            { config }
        )
    }

    /**
     * A list of allowed reply values
     *
     * Get a list of allowed replies that can be used for the 'reply' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedReplies(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedReplies'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedReplies'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedReplies,
            { config }
        )
    }

    /**
     * A list of allowed requirement values
     *
     * Get a list of allowed requirements that can be used for the 'requirement' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedRequirements(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedRequirements'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedRequirements'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedRequirements,
            { config }
        )
    }

    /**
     * A list of allowed contract types
     *
     * Get a list of allowed types that can be used for the 'type' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedTypes'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedTypes,
            { config }
        )
    }

    /**
     * A list of allowed workflow steps
     *
     * Get a list of allowed workflow steps that can be used for the 'workflow' attribute of contracts
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedWorkflowSteps(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getAllowedWorkflowSteps'>> {
        return invokeOperation<OperationResponse<'contract_getAllowedWorkflowSteps'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedWorkflowSteps,
            { config }
        )
    }

    /**
     * Get file from the contract
     *
     * Get file from the contract
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the contract
     * @param fileId Path parameter "fileId" (string, pattern .+). File id
     * @param config Axios request configuration overrides.
     */
    async getFile(
        uuid: OperationPathParams<'contract_getFile'>['uuid'],
        fileId: OperationPathParams<'contract_getFile'>['fileId'],
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'contract_getFile'>> {
        return invokeOperation<OperationResponse<'contract_getFile'>>(
            this.client,
            this.basePath,
            this.operations.getFile,
            { pathParams: { 'uuid': uuid, 'fileId': fileId }, config }
        )
    }

    /**
     * List contract milestones on an contract
     *
     * List contract milestones on an contract.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the contract
     * @param config Axios request configuration overrides.
     */
    async getMilestones(uuid: OperationPathParams<'contract_getMilestones'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getMilestones'>> {
        return invokeOperation<OperationResponse<'contract_getMilestones'>>(
            this.client,
            this.basePath,
            this.operations.getMilestones,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Lists available orderings
     *
     * Lists all orderings available to the contracts endpoint. These values can be used by the order parameter when listing contracts.
     *
     * @param config Axios request configuration overrides.
     */
    async getOrderings(config?: AxiosRequestConfig): Promise<OperationResponse<'contract_getOrderings'>> {
        return invokeOperation<OperationResponse<'contract_getOrderings'>>(
            this.client,
            this.basePath,
            this.operations.getOrderings,
            { config }
        )
    }

    /**
     * Lists all contracts
     *
     * Lists all contracts in the Pure instance. If you need to filter the contracts returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned contracts per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /contracts/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'contract_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'contract_list'>> {
        return invokeOperation<OperationResponse<'contract_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * Lists all dependents to a contract
     *
     * Lists all dependents to a contract with the specified UUID. If the user does not have access to view all the dependent content, an authorization error will be thrown.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the contract
     * @param params Optional query parameters: verbose - boolean, default false. Default: false. Setting this to true will add links and names to the output but will also have a contract on performance. use with caution.
     * @param config Axios request configuration overrides.
     */
    async listDependents(
        uuid: OperationPathParams<'contract_dependents'>['uuid'],
        params?: OperationQuery<'contract_dependents'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'contract_dependents'>> {
        return invokeOperation<OperationResponse<'contract_dependents'>>(
            this.client,
            this.basePath,
            this.operations.listDependents,
            { pathParams: { 'uuid': uuid }, query: params, config }
        )
    }

    /**
     * Lists notes
     *
     * Lists notes associated with a student thesis ordered by date (nulls last)
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student thesis to get notes for
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned notes per request; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start
     * @param config Axios request configuration overrides.
     */
    async listNotes(
        uuid: OperationPathParams<'contract_listNotes'>['uuid'],
        params?: OperationQuery<'contract_listNotes'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'contract_listNotes'>> {
        return invokeOperation<OperationResponse<'contract_listNotes'>>(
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
    async lock(uuid: OperationPathParams<'contract_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'contract_lock'>> {
        return invokeOperation<OperationResponse<'contract_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Look up contracts by identifier
     *
     * Returns a single contract matching a specific identifier. Provide 'idSource' (the id-source name) and 'value' for primary/secondary source id lookup. Use GET /contracts/allowed-lookup-source-id-names to retrieve the valid id-source names.
     *
     * @param params Required query parameters: idSource - string. Id-source name. Must be one of the values returned by GET /contracts/allowed-lookup-source-id-names.; value - string. The identifier value to look up.
     * @param config Axios request configuration overrides.
     */
    async lookup(params?: OperationQuery<'contract_lookup'>, config?: AxiosRequestConfig): Promise<OperationResponse<'contract_lookup'>> {
        return invokeOperation<OperationResponse<'contract_lookup'>>(
            this.client,
            this.basePath,
            this.operations.lookup,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for contracts
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists contracts in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'contract_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'contract_query'>> {
        return invokeOperation<OperationResponse<'contract_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete contract
     *
     * Delete contract with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the contract
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'contract_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'contract_delete'>> {
        return invokeOperation<OperationResponse<'contract_delete'>>(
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
    async unlock(uuid: OperationPathParams<'contract_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'contract_unlock'>> {
        return invokeOperation<OperationResponse<'contract_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update contract
     *
     * Update contract with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the contract to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'contract_update'>['uuid'],
        body: OperationBody<'contract_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'contract_update'>> {
        return invokeOperation<OperationResponse<'contract_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Upload file for a specific contract
     *
     * Uploads file for the contract
     *
     * @param body Required request body
     * @param config Axios request configuration overrides.
     */
    async uploadFile(body: OperationBody<'contract_fileUploads'>, config?: AxiosRequestConfig): Promise<OperationResponse<'contract_fileUploads'>> {
        return invokeOperation<OperationResponse<'contract_fileUploads'>>(
            this.client,
            this.basePath,
            this.operations.uploadFile,
            { body, config }
        )
    }
}
