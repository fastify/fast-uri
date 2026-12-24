'use strict'

const test = require('tape')
const fastURI = require('..')

// Node.js detects the named exports of a CommonJS module statically, so a
// property of `module.exports` is not necessarily importable by name.
test('every export is available as an ESM named import', async (t) => {
  const ns = await import('../index.js')

  t.equal(ns.default, fastURI, 'default')
  for (const name of Object.keys(fastURI)) {
    t.equal(ns[name], fastURI[name], name)
  }
  t.end()
})
