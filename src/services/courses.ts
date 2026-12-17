import type { AxiosRequestConfig } from 'axios'

import type { PureClient } from '../pure-client'

import type {
    OperationBody,
    OperationPathParams,
    OperationQuery,
    OperationResponse,
} from './operation-types'
import { coursesServiceConfig, invokeOperation } from './service-config'

export interface CoursesServiceOptions {
    basePath?: string
}

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>

export class CoursesService {
    private readonly basePath: string
    private readonly operations = coursesServiceConfig.operations

    constructor(private readonly client: PureClientLike, options: CoursesServiceOptions = {}) {
        this.basePath = options.basePath ?? coursesServiceConfig.basePath
    }
    /**
     * Create course
     *
     * Create course
     *
     * @param body Required request body. The content to create
     * @param config Axios request configuration overrides.
     */
    async create(body: OperationBody<'course_create'>, config?: AxiosRequestConfig): Promise<OperationResponse<'course_create'>> {
        return invokeOperation<OperationResponse<'course_create'>>(
            this.client,
            this.basePath,
            this.operations.create,
            { body, config }
        )
    }

    /**
     * Create note
     *
     * Create note and associate it with a course
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the course to add note to
     * @param body Required request body. The note to create
     * @param config Axios request configuration overrides.
     */
    async createNote(
        uuid: OperationPathParams<'course_createNote'>['uuid'],
        body: OperationBody<'course_createNote'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'course_createNote'>> {
        return invokeOperation<OperationResponse<'course_createNote'>>(
            this.client,
            this.basePath,
            this.operations.createNote,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Filter operation for courses
     *
     * Lists courses in the Pure instance that match the provided filter. Unlike the GET version, a JSON document is posted with the request containing additional filtering options not available as query parameters. The request body is validated against the filter schema. A body that contains an unknown property, at the top level or inside a nested filter value, is rejected with HTTP 400 and an application/problem+json response that names the first unknown property found.
     *
     * @param body Required request body. The filter to perform
     * @param config Axios request configuration overrides.
     */
    async filter(body: OperationBody<'course_filter'>, config?: AxiosRequestConfig): Promise<OperationResponse<'course_filter'>> {
        return invokeOperation<OperationResponse<'course_filter'>>(
            this.client,
            this.basePath,
            this.operations.filter,
            { body, config }
        )
    }

    /**
     * Get course
     *
     * Get course with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the desired course
     * @param config Axios request configuration overrides.
     */
    async get(uuid: OperationPathParams<'course_get'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'course_get'>> {
        return invokeOperation<OperationResponse<'course_get'>>(
            this.client,
            this.basePath,
            this.operations.get,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * A list of allowed classified identifier types
     *
     * Get a list of allowed classified identifier types that can be used for the 'identifiers.type' attribute of courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedClassifiedIdentifierTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedClassifiedIdentifierTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedClassifiedIdentifierTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedClassifiedIdentifierTypes,
            { config }
        )
    }

    /**
     * A list of allowed access types for course files
     *
     * Get a list of allowed course files access types on course
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCourseFileAccessTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedCourseFileAccessTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedCourseFileAccessTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCourseFileAccessTypes,
            { config }
        )
    }

    /**
     * A list of allowed license types for course files
     *
     * Get a list of allowed course files license types on course
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCourseFileLicenseTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedCourseFileLicenseTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedCourseFileLicenseTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCourseFileLicenseTypes,
            { config }
        )
    }

    /**
     * A list of allowed file types for course files
     *
     * Get a list of allowed course file types on course
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCourseFileTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedCourseFileTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedCourseFileTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCourseFileTypes,
            { config }
        )
    }

    /**
     * A list of allowed role types for course lecturers on a given course occurrence
     *
     * Get a list of allowed lecturer role types on course occurrence
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCourseOccurrenceLecturerRoleTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedCourseOccurrenceLecturerRoleTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedCourseOccurrenceLecturerRoleTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCourseOccurrenceLecturerRoleTypes,
            { config }
        )
    }

    /**
     * A list of allowed semester types for course occurrences
     *
     * Get a list of allowed course occurrence semester types on course
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCourseOccurrenceSemesterTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedCourseOccurrenceSemesterTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedCourseOccurrenceSemesterTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCourseOccurrenceSemesterTypes,
            { config }
        )
    }

    /**
     * A list of allowed credit types
     *
     * Get a list of allowed credit types on courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedCreditTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedCreditTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedCreditTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCreditTypes,
            { config }
        )
    }

    /**
     * Get allowed classifications for the custom-defined field associated with the course
     *
     * Get allowed classifications for the custom-defined field associated with the course.
     *
     * @param propertyName Path parameter "propertyName" (string). PropertyName for the desired custom-defined field
     * @param config Axios request configuration overrides.
     */
    async getAllowedCustomDefinedFieldClassifications(propertyName: OperationPathParams<'course_getAllowedCustomDefinedFieldClassifications'>['propertyName'], config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedCustomDefinedFieldClassifications'>> {
        return invokeOperation<OperationResponse<'course_getAllowedCustomDefinedFieldClassifications'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedCustomDefinedFieldClassifications,
            { pathParams: { 'propertyName': propertyName }, config }
        )
    }

    /**
     * A list of allowed description types
     *
     * Get a list of allowed types for descriptions on courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedDescriptionTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedDescriptionTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedDescriptionTypes'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedDescriptionTypes,
            { config }
        )
    }

    /**
     * A list of allowed formats
     *
     * Get a list of allowed formats on courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedFormats(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedFormats'>> {
        return invokeOperation<OperationResponse<'course_getAllowedFormats'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedFormats,
            { config }
        )
    }

    /**
     * A list of allowed image types
     *
     * Get a list of allowed image types that can be used for the 'images.type' attribute of courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedImageTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedImageTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedImageTypes'>>(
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
    async getAllowedKeywordGroupConfigurationClassifications(id: OperationPathParams<'course_getAllowedKeywordGroupConfigurationClassifications'>['id'], config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedKeywordGroupConfigurationClassifications'>> {
        return invokeOperation<OperationResponse<'course_getAllowedKeywordGroupConfigurationClassifications'>>(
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
    async getAllowedKeywordGroupConfigurations(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedKeywordGroupConfigurations'>> {
        return invokeOperation<OperationResponse<'course_getAllowedKeywordGroupConfigurations'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedKeywordGroupConfigurations,
            { config }
        )
    }

    /**
     * A list of allowed languages
     *
     * Get a list of allowed languages on courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLanguages(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedLanguages'>> {
        return invokeOperation<OperationResponse<'course_getAllowedLanguages'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLanguages,
            { config }
        )
    }

    /**
     * A list of allowed levels
     *
     * Get a list of allowed levels on courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLevels(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedLevels'>> {
        return invokeOperation<OperationResponse<'course_getAllowedLevels'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLevels,
            { config }
        )
    }

    /**
     * A list of allowed link types
     *
     * Get a list of allowed link types that can be used for the 'links.linkType' attribute of courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLinkTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedLinkTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedLinkTypes'>>(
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
    async getAllowedLocales(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedLocales'>> {
        return invokeOperation<OperationResponse<'course_getAllowedLocales'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLocales,
            { config }
        )
    }

    /**
     * A list of allowed source-system names for source identifier lookup
     *
     * Get a list of allowed source-system names (id-sources) that can be used as 'idSource' when calling GET /courses/lookup.
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedLookupSourceIdNames(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedLookupSourceIdNames'>> {
        return invokeOperation<OperationResponse<'course_getAllowedLookupSourceIdNames'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedLookupSourceIdNames,
            { config }
        )
    }

    /**
     * A list of allowed course types
     *
     * Get a list of allowed types that can be used for the 'type' attribute of courses
     *
     * @param config Axios request configuration overrides.
     */
    async getAllowedTypes(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedTypes'>> {
        return invokeOperation<OperationResponse<'course_getAllowedTypes'>>(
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
    async getAllowedWorkflowSteps(config?: AxiosRequestConfig): Promise<OperationResponse<'course_getAllowedWorkflowSteps'>> {
        return invokeOperation<OperationResponse<'course_getAllowedWorkflowSteps'>>(
            this.client,
            this.basePath,
            this.operations.getAllowedWorkflowSteps,
            { config }
        )
    }

    /**
     * Get file from the course
     *
     * Get file from the course
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the course
     * @param fileId Path parameter "fileId" (string, pattern .+). File id
     * @param config Axios request configuration overrides.
     */
    async getFile(
        uuid: OperationPathParams<'course_getFile'>['uuid'],
        fileId: OperationPathParams<'course_getFile'>['fileId'],
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'course_getFile'>> {
        return invokeOperation<OperationResponse<'course_getFile'>>(
            this.client,
            this.basePath,
            this.operations.getFile,
            { pathParams: { 'uuid': uuid, 'fileId': fileId }, config }
        )
    }

    /**
     * Lists all courses
     *
     * Lists all courses in the Pure instance. If you need to filter the courses returned, see the POST version which supports additional filtering.
     *
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned courses per request.; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start; order - string. The order of the list, must be a value from /courses/orderings
     * @param config Axios request configuration overrides.
     */
    async list(params?: OperationQuery<'course_list'>, config?: AxiosRequestConfig): Promise<OperationResponse<'course_list'>> {
        return invokeOperation<OperationResponse<'course_list'>>(
            this.client,
            this.basePath,
            this.operations.list,
            { query: params, config }
        )
    }

    /**
     * Lists notes
     *
     * Lists notes associated with a course ordered by date (nulls last)
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the course to get notes for
     * @param params Optional query parameters: size - integer (int32), max 1000, default 10. Number of returned notes per request; offset - integer (int32), default 0. The offset for the returned list. 0 or null value is from the start
     * @param config Axios request configuration overrides.
     */
    async listNotes(
        uuid: OperationPathParams<'course_listNotes'>['uuid'],
        params?: OperationQuery<'course_listNotes'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'course_listNotes'>> {
        return invokeOperation<OperationResponse<'course_listNotes'>>(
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
    async lock(uuid: OperationPathParams<'course_lock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'course_lock'>> {
        return invokeOperation<OperationResponse<'course_lock'>>(
            this.client,
            this.basePath,
            this.operations.lock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Look up courses by identifier
     *
     * Returns a single course matching a specific identifier. Provide 'idSource' (the id-source name) and 'value' for primary/secondary source id lookup. Use GET /courses/allowed-lookup-source-id-names to retrieve the valid id-source names.
     *
     * @param params Required query parameters: idSource - string. Id-source name. Must be one of the values returned by GET /courses/allowed-lookup-source-id-names.; value - string. The identifier value to look up.
     * @param config Axios request configuration overrides.
     */
    async lookup(params?: OperationQuery<'course_lookup'>, config?: AxiosRequestConfig): Promise<OperationResponse<'course_lookup'>> {
        return invokeOperation<OperationResponse<'course_lookup'>>(
            this.client,
            this.basePath,
            this.operations.lookup,
            { query: params, config }
        )
    }

    /**
     * DEPRECATED - use '/filter' - Query operation for courses
     *
     * DEPRECATED - use the POST /filter endpoint instead. Lists courses in the Pure instance that matches the provided query, similar to the GET version, instead of using parameters to alter the response, an JSON document is posted with the request. The JSON document contains fields for all the parameters available for the GET version, but also additional filtering options.
     *
     * @deprecated Use the corresponding filter operation instead.
     *
     * @param body Required request body. The query to perform
     * @param config Axios request configuration overrides.
     */
    async query(body: OperationBody<'course_query'>, config?: AxiosRequestConfig): Promise<OperationResponse<'course_query'>> {
        return invokeOperation<OperationResponse<'course_query'>>(
            this.client,
            this.basePath,
            this.operations.query,
            { body, config }
        )
    }

    /**
     * Delete course
     *
     * Delete course with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the course
     * @param config Axios request configuration overrides.
     */
    async remove(uuid: OperationPathParams<'course_delete'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'course_delete'>> {
        return invokeOperation<OperationResponse<'course_delete'>>(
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
    async unlock(uuid: OperationPathParams<'course_unlock'>['uuid'], config?: AxiosRequestConfig): Promise<OperationResponse<'course_unlock'>> {
        return invokeOperation<OperationResponse<'course_unlock'>>(
            this.client,
            this.basePath,
            this.operations.unlock,
            { pathParams: { 'uuid': uuid }, config }
        )
    }

    /**
     * Update courses
     *
     * Update courses with specific UUID.
     *
     * @param uuid Path parameter "uuid" (string (uuid), pattern .+). UUID of the course to update
     * @param body Required request body. The content to update
     * @param config Axios request configuration overrides.
     */
    async update(
        uuid: OperationPathParams<'course_update'>['uuid'],
        body: OperationBody<'course_update'>,
        config?: AxiosRequestConfig,
    ): Promise<OperationResponse<'course_update'>> {
        return invokeOperation<OperationResponse<'course_update'>>(
            this.client,
            this.basePath,
            this.operations.update,
            { pathParams: { 'uuid': uuid }, body, config }
        )
    }

    /**
     * Upload file to a specific course
     *
     * Uploads file for the course
     *
     * @param body Required request body
     * @param config Axios request configuration overrides.
     */
    async uploadFile(body: OperationBody<'course_fileUploads'>, config?: AxiosRequestConfig): Promise<OperationResponse<'course_fileUploads'>> {
        return invokeOperation<OperationResponse<'course_fileUploads'>>(
            this.client,
            this.basePath,
            this.operations.uploadFile,
            { body, config }
        )
    }
}
