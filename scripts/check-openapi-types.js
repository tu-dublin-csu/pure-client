#!/usr/bin/env node

import fs from 'fs'
import os from 'os'
import path from 'path'
import { spawnSync } from 'child_process'

const sourcePath = path.resolve('openapi/openapi.yaml')
const generatedPath = path.resolve('src/generated/pure.ts')
const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'pure-client-types-'))
const temporaryPath = path.join(temporaryDirectory, 'pure.ts')

try {
    const generation = spawnSync(
        'npx',
        ['openapi-typescript', sourcePath, '--output', temporaryPath],
        { encoding: 'utf8', stdio: 'inherit' }
    )

    if (generation.status !== 0) {
        process.exit(generation.status ?? 1)
    }

    const legacyHelper = 'type WithRequired<T, K extends keyof T> = T & {\n    [P in K]-?: T[P];\n};\n'
    const expectedHelper = 'type WithRequired<T, K extends keyof NonNullable<T>> = NonNullable<T> & {\n    [P in K]-?: NonNullable<T>[P];\n};\n'
    const expected = fs.readFileSync(temporaryPath, 'utf8').replace(legacyHelper, expectedHelper)
    const actual = fs.existsSync(generatedPath) ? fs.readFileSync(generatedPath, 'utf8') : ''

    if (actual !== expected) {
        console.error('Generated OpenAPI types are stale. Run `npm run types:generate`.')
        process.exit(1)
    }

    console.log('OpenAPI types check passed.')
} finally {
    fs.rmSync(temporaryDirectory, { recursive: true })
}
