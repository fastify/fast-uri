'use strict'

const test = require('tape')
const fastURI = require('..')

test('WebSocket paths that dot segments reduce to the root normalize like the root', (t) => {
  for (const scheme of ['ws', 'wss']) {
    const root = fastURI.normalize(`${scheme}://example.com/`)
    const rootWithQuery = fastURI.normalize(`${scheme}://example.com/?a=b`)

    for (const path of ['/.', '/./', '/..', '/../', '/chat/..', '/chat/../', '/a/b/../../.']) {
      const uri = `${scheme}://example.com${path}`

      t.equal(fastURI.normalize(uri), root, `${uri} normalizes to ${root}`)
      t.equal(fastURI.normalize(`${uri}?a=b`), rootWithQuery, `${uri}?a=b normalizes to ${rootWithQuery}`)
      t.equal(fastURI.normalize(fastURI.normalize(uri)), fastURI.normalize(uri), `${uri} normalization is stable`)
    }
  }

  t.end()
})

test('WebSocket paths that dot segments do not reduce to the root are kept', (t) => {
  for (const scheme of ['ws', 'wss']) {
    t.equal(fastURI.normalize(`${scheme}://example.com/a/b/..`), `${scheme}://example.com/a/`)
    t.equal(fastURI.normalize(`${scheme}://example.com/./a`), `${scheme}://example.com/a`)
    t.equal(fastURI.normalize(`${scheme}://example.com/a/..//`), `${scheme}://example.com//`)
    t.equal(
      fastURI.serialize({ scheme, host: 'example.com', resourceName: '/a/..' }, { absolutePath: true }),
      `${scheme}://example.com/a/..`,
      'absolutePath keeps dot segments'
    )
  }

  t.end()
})
