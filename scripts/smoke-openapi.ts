#!/usr/bin/env tsx

import { config } from 'dotenv'

import {
    ActivitiesService,
    ApplicationsService,
    AuthorCollaborationsService,
    AwardsService,
    ChangesService,
    ClassificationSchemesService,
    ConceptsService,
    ContractsService,
    DataSetsService,
    EquipmentService,
    EthicalReviewsService,
    EventsService,
    ExternalOrganizationsService,
    ExternalPersonsService,
    FingerprintsService,
    FundingOpportunitiesService,
    ImpactsService,
    JournalsService,
    MilestonesService,
    OrganizationsService,
    PersonExpertisesService,
    PersonsService,
    PressMediaService,
    PrizesService,
    ProjectsService,
    PublishersService,
    PureClient,
    ResearchOutputsService,
    RolesService,
    StudentThesesService,
    ThesauriService,
    UsersService
} from '../src'

config({
    path: process.env.PURE_ENV_FILE ?? '.devcontainer/devcontainer.env',
    override: true
})

type SmokeResult = {
    name: string
    status: 'passed' | 'failed'
    detail: string
}

const url = process.env.PURE_URL
const apiKey = process.env.PURE_API_KEY

if (!url || !apiKey) {
    console.error('PURE_URL and PURE_API_KEY must be configured before running the smoke test.')
    process.exit(1)
}

const client = new PureClient(url, apiKey, {
    timeout: 30_000,
    maxRetries: 0
})

const services = {
    changes: new ChangesService(client),
    activities: new ActivitiesService(client),
    applications: new ApplicationsService(client),
    awards: new AwardsService(client),
    authorCollaborations: new AuthorCollaborationsService(client),
    classificationSchemes: new ClassificationSchemesService(client),
    concepts: new ConceptsService(client),
    contracts: new ContractsService(client),
    dataSets: new DataSetsService(client),
    equipment: new EquipmentService(client),
    ethicalReviews: new EthicalReviewsService(client),
    events: new EventsService(client),
    externalOrganizations: new ExternalOrganizationsService(client),
    externalPersons: new ExternalPersonsService(client),
    fingerprints: new FingerprintsService(client),
    fundingOpportunities: new FundingOpportunitiesService(client),
    impacts: new ImpactsService(client),
    journals: new JournalsService(client),
    milestones: new MilestonesService(client),
    organizations: new OrganizationsService(client),
    personExpertises: new PersonExpertisesService(client),
    persons: new PersonsService(client),
    pressMedia: new PressMediaService(client),
    prizes: new PrizesService(client),
    projects: new ProjectsService(client),
    publishers: new PublishersService(client),
    researchOutputs: new ResearchOutputsService(client),
    roles: new RolesService(client),
    studentTheses: new StudentThesesService(client),
    thesauri: new ThesauriService(client),
    users: new UsersService(client)
}

const checks: Array<[string, () => Promise<unknown>]> = [
    ['activities.filter', () => services.activities.filter({ size: 1, offset: 0 })],
    ['activities.lookup metadata', () => services.activities.getAllowedLookupSourceIdNames()],
    ['changes.allowed operations', () => services.changes.getAllowedOperations()],
    ['changes.allowed system names', () => services.changes.getAllowedSystemNames()],
    ['changes.poll yesterday', () => services.changes.getChanges(yesterday(), { size: 1 })],
    ['applications.filter', () => services.applications.filter({ size: 1, offset: 0 })],
    ['awards.filter', () => services.awards.filter({ size: 1, offset: 0 })],
    ['author-collaborations.filter', () => services.authorCollaborations.filter({ size: 1, offset: 0 })],
    ['classification-schemes.filter', () => services.classificationSchemes.filter({ size: 1, offset: 0 })],
    ['concepts.filter', () => services.concepts.filter({ size: 1, offset: 0 })],
    ['contracts.filter', () => services.contracts.filter({ size: 1, offset: 0 })],
    ['data-sets.filter', () => services.dataSets.filter({ size: 1, offset: 0 })],
    ['equipment.filter', () => services.equipment.filter({ size: 1, offset: 0 })],
    ['ethical-reviews.filter', () => services.ethicalReviews.filter({ size: 1, offset: 0 })],
    ['events.filter', () => services.events.filter({ size: 1, offset: 0 })],
    ['external-organizations.filter', () => services.externalOrganizations.filter({ size: 1, offset: 0 })],
    ['external-persons.filter', () => services.externalPersons.filter({ size: 1, offset: 0 })],
    ['fingerprints.filter', () => services.fingerprints.filter({ size: 1, offset: 0 })],
    ['funding-opportunities.filter', () => services.fundingOpportunities.filter({ size: 1, offset: 0 })],
    ['impacts.filter', () => services.impacts.filter({ size: 1, offset: 0 })],
    ['journals.filter', () => services.journals.filter({ size: 1, offset: 0 })],
    ['milestones.filter', () => services.milestones.filter({ size: 1, offset: 0 })],
    ['organizations.filter', () => services.organizations.filter({ size: 1, offset: 0 })],
    ['person-expertises.filter', () => services.personExpertises.filter({ size: 1, offset: 0 })],
    ['persons.filter', () => services.persons.filter({ size: 1, offset: 0 })],
    ['pressmedia.filter', () => services.pressMedia.filter({ size: 1, offset: 0 })],
    ['prizes.filter', () => services.prizes.filter({ size: 1, offset: 0 })],
    ['projects.filter', () => services.projects.filter({ size: 1, offset: 0 })],
    ['publishers.filter', () => services.publishers.filter({ size: 1, offset: 0 })],
    ['research-outputs.filter', () => services.researchOutputs.filter({ size: 1, offset: 0 })],
    ['student-theses.filter', () => services.studentTheses.filter({ size: 1, offset: 0 })],
    ['users.filter', () => services.users.filter({ size: 1, offset: 0 })],
    ['roles.list', () => services.roles.list()],
    ['thesauri.list', () => services.thesauri.list({ size: 1, offset: 0 })]
]

const results: SmokeResult[] = []

for (const [name, check] of checks) {
    try {
        const response = await check()
        const itemCount = getItemCount(response)
        results.push({
            name,
            status: 'passed',
            detail: itemCount === undefined ? 'response received' : `${itemCount} item(s)`
        })
    } catch (error) {
        results.push({
            name,
            status: 'failed',
            detail: formatError(error)
        })
    }
}

for (const result of results) {
    console.log(`${result.status === 'passed' ? 'PASS' : 'FAIL'} ${result.name}: ${result.detail}`)
}

const failed = results.filter(({ status }) => status === 'failed')
console.log(`\n${results.length - failed.length}/${results.length} smoke checks passed.`)

if (failed.length > 0) {
    process.exitCode = 1
}

function yesterday(): string {
    const date = new Date()
    date.setUTCDate(date.getUTCDate() - 1)
    return date.toISOString().slice(0, 10)
}

function getItemCount(value: unknown): number | undefined {
    if (!value || typeof value !== 'object') {
        return undefined
    }

    const items = Reflect.get(value, 'items')
    return Array.isArray(items) ? items.length : undefined
}

function formatError(error: unknown): string {
    if (!error || typeof error !== 'object') {
        return String(error)
    }

    const status = Reflect.get(error, 'status')
    const message = Reflect.get(error, 'message')
    return status ? `HTTP ${String(status)}${message ? ` - ${String(message)}` : ''}` : String(message ?? error)
}
