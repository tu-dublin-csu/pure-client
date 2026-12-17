import type { AxiosRequestConfig } from 'axios'

import {
    ChangesService,
    ConferenceSeriesService,
    ContractsService,
    CoursesService,
    EducationsService,
    FingerprintsService,
    KeywordGroupConfigurationsService,
    PersonExpertisesService,
    SemestersService,
    SpecializationsService,
    StudentProjectsService
} from '../../src'
import type { PureClient } from '../../src/pure-client'

type PureClientLike = Pick<PureClient, 'get' | 'post' | 'put' | 'delete'>
type ServiceFactory = new (client: PureClientLike) => object

describe('new contract service wrappers', () => {
    let client: jest.Mocked<PureClientLike>

    beforeEach(() => {
        client = {
            get: jest.fn(),
            post: jest.fn(),
            put: jest.fn(),
            delete: jest.fn()
        } as unknown as jest.Mocked<PureClientLike>
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

    it('polls changes with an encoded resumption token and query', async () => {
        const service = new ChangesService(client)
        const params = { size: 10, operation: 'UPDATED' }
        const config: AxiosRequestConfig = { timeout: 500 }
        const response = { items: [], moreChanges: false, resumptionToken: 'next' }

        client.get.mockResolvedValueOnce(response)

        await expect(service.getChanges('token/with spaces', params, config)).resolves.toBe(response)
        expect(client.get).toHaveBeenCalledWith('/changes/token%2Fwith%20spaces', params, config)
    })

    it.each([
        [ConferenceSeriesService, 'filter', '/conference-series/filter'],
        [ContractsService, 'filter', '/contracts/filter'],
        [CoursesService, 'filter', '/courses/filter'],
        [EducationsService, 'filter', '/educations/filter'],
        [FingerprintsService, 'filter', '/fingerprints/filter'],
        [PersonExpertisesService, 'filter', '/person-expertises/filter'],
        [StudentProjectsService, 'filter', '/student-projects/filter']
    ] as unknown as Array<[ServiceFactory, string, string]>)(
        'routes filter requests for %p',
        async (Service, method, expectedPath) => {
        const service = new Service(client)
        const body = { window: { size: 10 } } as never
        const response = { count: 0, items: [] }

        client.post.mockResolvedValueOnce(response)

        const invoke = Reflect.get(service, method) as (...args: unknown[]) => Promise<unknown>
        await expect(invoke.call(service, body)).resolves.toBe(response)
        expect(client.post).toHaveBeenCalledWith(expectedPath, body, undefined, undefined)
        }
    )

    it.each([
        [KeywordGroupConfigurationsService, 'list', '/keyword-group-configurations'],
        [SemestersService, 'list', '/semesters'],
        [SpecializationsService, 'list', '/specializations']
    ] as unknown as Array<[ServiceFactory, string, string]>)('routes list requests for %p', async (Service, method, expectedPath) => {
        const service = new Service(client)
        const response = { items: [] }

        client.get.mockResolvedValueOnce(response)

        const invoke = Reflect.get(service, method) as (...args: unknown[]) => Promise<unknown>
        await expect(invoke.call(service)).resolves.toBe(response)
        expect(client.get).toHaveBeenCalledWith(expectedPath, undefined, undefined)
    })
})
