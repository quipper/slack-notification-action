import { readFile } from 'node:fs/promises'
import { buildSchema, validateSchema } from 'graphql-17'
import { expect, test } from 'vitest'

// graphql is pinned to v16 because graphql v17 rejects the GitHub GraphQL schema, e.g.,
// "Interface field Node.id is not deprecated, so implementation field Project.id must not be deprecated."
// If this test fails, graphql v17 accepts the schema. Unpin graphql as follows:
//   - Remove the graphql rule from .github/renovate.json
//   - Remove graphql-17 from package.json and this test
test('graphql v17 still rejects the GitHub GraphQL schema', async () => {
  const sdl = await readFile('node_modules/@octokit/graphql-schema/schema.graphql', 'utf-8')
  // Same as graphql-codegen, which loads the schema with assumeValidSDL
  const schema = buildSchema(sdl, { assumeValidSDL: true })
  const errors = validateSchema(schema)
  expect(errors.length, 'graphql v17 accepts the schema now. Unpin graphql v16.').toBeGreaterThan(0)
})
