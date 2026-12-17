import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { studentProjectsServiceConfig, invokeOperation } from './service-config'

export interface StudentProjectsServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class StudentProjectsService {
    private readonly basePath: string
    private readonly operations = studentProjectsServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: StudentProjectsServiceOptions = {}) {
        this.basePath = options.basePath ?? studentProjectsServiceConfig.basePath
    }
    /**
     * Create student project
     *
     * Create student project
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'studentProject_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_create'>> {
        return invokeOperation<OperationResponse<'studentProject_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Create note
     *
     * Create note and associate it with an student project
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student project to add note to
     * @param body Required request body. The note to create
     * @param config Axios request configuration overrides.
     */
    async createNote(
        uuid: OperationPathParams<'studentProject_createNote'>['uuid'],
        body: OperationBody<'studentProject_createNote'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'studentProject_createNote'>> {
        return invokeOperation<OperationResponse<'studentProject_createNote'>>(
            this.client,
            this.basePath,
            this.operations.createNote,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Filter operation for student projects
     *
     * Lists student projects in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'studentProject_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_filter'>> {
        return invokeOperation<OperationResponse<'studentProject_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get student project
     *
     * Get student project with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired student project
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'studentProject_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_get'>> {
        return invokeOperation<OperationResponse<'studentProject_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * A list of allowed document licenses
     *
     * Get a list of allowed document licenses for student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedAppendixDocumentLicenses(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedAppendixDocumentLicenses'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedAppendixDocumentLicenses'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedAppendixDocumentLicenses,
            { config }
        )
    }

    /**
     * A list of allowed document types
     *
     * Get a list of allowed types for documents on student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedAppendixDocumentTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedAppendixDocumentTypes'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedAppendixDocumentTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedAppendixDocumentTypes,
            { config }
        )
    }

    /**
     * A list of allowed campuses
     *
     * Get a list of allowed campuses on student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCampuses(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedCampuses'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedCampuses'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCampuses,
            { config }
        )
    }

    /**
     * A list of allowed document licenses
     *
     * Get a list of allowed document licenses for student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedDocumentLicenses(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedDocumentLicenses'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedDocumentLicenses'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedDocumentLicenses,
            { config }
        )
    }

    /**
     * A list of allowed document types
     *
     * Get a list of allowed types for documents on student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedDocumentTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedDocumentTypes'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedDocumentTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedDocumentTypes,
            { config }
        )
    }

    /**
     * A list of allowed external collaborator rules
     *
     * Get a list of allowed external collaborator rules for the 'externalCollaborators' property on student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedExternalCollaboratorRoles(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedExternalCollaboratorRoles'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedExternalCollaboratorRoles'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedExternalCollaboratorRoles,
            { config }
        )
    }

    /**
     * A list of allowed groups
     *
     * Get a list of allowed groups on student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedGroups(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedGroups'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedGroups'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedGroups,
            { config }
        )
    }

    /**
     * A list of allowed image types
     *
     * Get a list of allowed image types that can be used for the 'images.type' attribute of activities
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedImageTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedImageTypes'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedImageTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedImageTypes,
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
    async getAllowedKeywordGroupConfigurationClassifications(id: OperationPathParams<'studentProject_getAllowedKeywordGroupConfigurationClassifications'>['id'], config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedKeywordGroupConfigurationClassifications'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedKeywordGroupConfigurationClassifications'>>(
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
    async getAllowedKeywordGroupConfigurations(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedKeywordGroupConfigurations'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedKeywordGroupConfigurations'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedKeywordGroupConfigurations,
            { config }
        )
    }

    /**
     * A list of allowed languages
     *
     * Get a list of allowed languages on student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLanguages(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedLanguages'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedLanguages'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLanguages,
            { config }
        )
    }

    /**
     * A list of allowed link types
     *
     * Get a list of allowed link types that can be used for the 'links.linkType' attribute of student project
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLinkTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedLinkTypes'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedLinkTypes'>>(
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
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed supervisor types
     *
     * Get a list of allowed supervisor types on student projects
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedSupervisorTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedSupervisorTypes'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedSupervisorTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedSupervisorTypes,
            { config }
        )
    }

    /**
     * A list of allowed student project types
     *
     * Get a list of allowed types that can be used for the 'type' attribute of student project
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedTypes'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedTypes,
            { config }
        )
    }

    /**
     * A list of allowed workflow steps in localized strings
     *
     * Get a list of allowed workflow steps.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedWorkflowSteps(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getAllowedWorkflowSteps'>> {
        return invokeOperation<OperationResponse<'studentProject_getAllowedWorkflowSteps'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedWorkflowSteps,
            { config }
        )
    }

    /**
     * Get file from the student project
     *
     * Get file from the student project
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student project
     * @param fileId Path parameter "fileId" (string, pattern .+). File id
     * @param config Axios request configuration overrides.
     */
    async getFile(
        uuid: OperationPathParams<'studentProject_getFile'>['uuid'],
        fileId: OperationPathParams<'studentProject_getFile'>['fileId'],
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'studentProject_getFile'>> {
        return invokeOperation<OperationResponse<'studentProject_getFile'>>(
            this.client,
            this.basePath,
            this.operations.getFile,
            { pathParams: { 'uuid': uuid, 'fileId': fileId }, config }
        )
    }

    /**
     * Lists available orderings
     *
     * Lists all orderings available to the student project endpoint. These values can be used by the order parameter.
     *
     * @param config Axios request configuration overrides.
     */
    async getOrderings(config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_getOrderings'>> {
        return invokeOperation<OperationResponse<'studentProject_getOrderings'>>(
            this.client,
            this.basePath,
            this.operations.getOrderings,
            { config }
        )
    }

    /**
     * Lists all student projects
     *
     * Lists all student projects in the Pure instance. If you need to filter the student projects returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned student projects per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /student-projects/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'studentProject_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_list'>> {
        return invokeOperation<OperationResponse<'studentProject_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * Lists all dependents to the student project
     *
     * Lists all dependents to the student project with the specified UUID. If the user does not have access to view all the dependent content, an authorization error will be thrown.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student project
     * @param params Optional query parameters: verbose - boolean. DEPRECATED - Parameter has no effect.
     * @param config Axios request configuration overrides.
     */
    async listDependents(
        uuid: OperationPathParams<'studentProject_dependents'>['uuid'],
        params?: OperationQuery<'studentProject_dependents'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'studentProject_dependents'>> {
        return invokeOperation<OperationResponse<'studentProject_dependents'>>(
            this.client,
            this.basePath,
            this.operations.listDependents,
            { pathParams: { 'uuid': uuid }, query: params, config }
        )
    }

    /**
     * Lists notes
     *
     * Lists notes associated with an student project ordered by date (nulls last)
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student project to get notes for
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned notes per request; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start
     * @param config Axios request configuration overrides.
     */
    async listNotes(
        uuid: OperationPathParams<'studentProject_listNotes'>['uuid'],
        params?: OperationQuery<'studentProject_listNotes'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'studentProject_listNotes'>> {
        return invokeOperation<OperationResponse<'studentProject_listNotes'>>(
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
    async lock(uuid: OperationPathParams<'studentProject_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_lock'>> {
        return invokeOperation<OperationResponse<'studentProject_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for student project
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists student projects in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'studentProject_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_query'>> {
        return invokeOperation<OperationResponse<'studentProject_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete student project
     *
     * Delete student project with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student project
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'studentProject_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_delete'>> {
        return invokeOperation<OperationResponse<'studentProject_delete'>>(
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
    async unlock(uuid: OperationPathParams<'studentProject_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_unlock'>> {
        return invokeOperation<OperationResponse<'studentProject_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update student project
     *
     * Update student project with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the student project to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'studentProject_update'>['uuid'],
        body: OperationBody<'studentProject_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'studentProject_update'>> {
        return invokeOperation<OperationResponse<'studentProject_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Upload file to a specific student project
     *
     * Uploads file for the student project
     *
     * @param body Required request body
     * @param config Axios request configuration overrides.
     */
    async uploadFile(body: OperationBody<'studentProject_fileUploads'>, config?: AxiosRequestConfig): Promise<OperationResponse<'studentProject_fileUploads'>> {
        return invokeOperation<OperationResponse<'studentProject_fileUploads'>>(
            this.client,
            this.basePath,
            this.operations.uploadFile,
            { body, config }
        )
    }
}
