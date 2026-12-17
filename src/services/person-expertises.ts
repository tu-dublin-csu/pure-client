import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { personExpertisesServiceConfig, invokeOperation } from './service-config'

export interface PersonExpertisesServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class PersonExpertisesService {
    private readonly basePath: string
    private readonly operations = personExpertisesServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: PersonExpertisesServiceOptions = {}) {
        this.basePath = options.basePath ?? personExpertisesServiceConfig.basePath
    }
    /**
     * Create person expertise
     *
     * Create person expertise
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'personExpertise_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_create'>> {
        return invokeOperation<OperationResponse<'personExpertise_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Filter operation for person expertises
     *
     * Lists person expertises in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'personExpertise_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_filter'>> {
        return invokeOperation<OperationResponse<'personExpertise_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get person expertise
     *
     * Get person expertise with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired person expertise
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'personExpertise_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_get'>> {
        return invokeOperation<OperationResponse<'personExpertise_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * A list of allowed area of expertise classifications
     *
     * Get a list of allowed area of expertise classifications that can be used for the 'allowedAreaOfExpertiseClassifications' attribute of person expertises
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedAreaOfExpertiseClassifications(config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_getAllowedAreaOfExpertiseClassifications'>> {
        return invokeOperation<OperationResponse<'personExpertise_getAllowedAreaOfExpertiseClassifications'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedAreaOfExpertiseClassifications,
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
    async getAllowedTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_getAllowedTypes'>> {
        return invokeOperation<OperationResponse<'personExpertise_getAllowedTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedTypes,
            { config }
        )
    }

    /**
     * A list of allowed workflow steps
     *
     * Get a list of allowed workflow steps that can be used for the 'workflow' attribute of person expertises
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedWorkflowSteps(config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_getAllowedWorkflowSteps'>> {
        return invokeOperation<OperationResponse<'personExpertise_getAllowedWorkflowSteps'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedWorkflowSteps,
            { config }
        )
    }

    /**
     * Lists available orderings
     *
     * Lists all orderings available to the person expertises endpoint. These values can be used by the order parameter when listing person expertises.
     *
     * @param config Axios request configuration overrides.
     */
    async getOrderings(config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_getOrderings'>> {
        return invokeOperation<OperationResponse<'personExpertise_getOrderings'>>(
            this.client,
            this.basePath,
            this.operations.getOrderings,
            { config }
        )
    }

    /**
     * Lists all person expertises
     *
     * Lists all person expertises in the Pure instance. If you need to filter the person expertises returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned person expertises per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /person-expertises/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'personExpertise_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_list'>> {
        return invokeOperation<OperationResponse<'personExpertise_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for person expertises
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists person expertises in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'personExpertise_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_query'>> {
        return invokeOperation<OperationResponse<'personExpertise_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete person expertise
     *
     * Delete person expertise with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the person expertise
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'personExpertise_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'personExpertise_delete'>> {
        return invokeOperation<OperationResponse<'personExpertise_delete'>>(
            this.client,
            this.basePath,
            this.operations.remove,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update person expertise
     *
     * Update person expertise with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the person expertise to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'personExpertise_update'>['uuid'],
        body: OperationBody<'personExpertise_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'personExpertise_update'>> {
        return invokeOperation<OperationResponse<'personExpertise_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }
}
