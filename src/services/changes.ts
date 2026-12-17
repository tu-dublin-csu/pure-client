import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { changesServiceConfig, invokeOperation } from './service-config'

export interface ChangesServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class ChangesService {
    private readonly basePath: string
    private readonly operations = changesServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: ChangesServiceOptions = {}) {
        this.basePath = options.basePath ?? changesServiceConfig.basePath
    }
    /**
     * A list of allowed operations
     *
     * Get a list of valid operations that can be used for filtering.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedOperations(config?: AxiosRequestConfig): Promise<OperationResponse<'changes_getAllowedOperations'>> {
        return invokeOperation<OperationResponse<'changes_getAllowedOperations'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedOperations,
            { config }
        )
    }

    /**
     * A list of allowed system names
     *
     * Get a list of valid system names that can be used for filtering.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedSystemNames(config?: AxiosRequestConfig): Promise<OperationResponse<'changes_getAllowedSystemNames'>> {
        return invokeOperation<OperationResponse<'changes_getAllowedSystemNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedSystemNames,
            { config }
        )
    }

    /**
     * Get changes
     *
     * Start with a UTC date (yyyy-MM-dd) or date and time (yyyy-MM-dd_HH-mm-ss). Start dates older than 30 days are rejected by default. Process the returned changes, then pass the resumptionToken from each response as tokenOrDate to continue. Continue while moreChanges is true; otherwise save the token and poll with it later. The size parameter is a maximum, so use moreChanges rather than the item count to decide whether to continue. Response timestamps include the Pure installation's configured timezone offset.
     *
     * @param tokenOrDate Path parameter "tokenOrDate" (string). UTC start date or date and time (yyyy-MM-dd or yyyy-MM-dd_HH-mm-ss), or a resumption token returned by an earlier request
     * @param params Optional query parameters: systemName - string. Optional system name filter; uuid - string. Optional uuid filter; operation - string. Optional operation filter; size - integer (int32). Optional maximum number of returned items, from 1 to 500. Defaults to 500; fewer items may be returned even when moreChanges is true.
     * @param config Axios request configuration overrides.
     */
    async getChanges(
        tokenOrDate: OperationPathParams<'changes_getChanges'>['tokenOrDate'],
        params?: OperationQuery<'changes_getChanges'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'changes_getChanges'>> {
        return invokeOperation<OperationResponse<'changes_getChanges'>>(
            this.client,
            this.basePath,
            this.operations.getChanges,
            { pathParams: { 'tokenOrDate': tokenOrDate }, query: params, config }
        )
    }
}
