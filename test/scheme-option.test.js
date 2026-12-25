'use strict'

const test = require('tape')
const fastURI = require('..')

test('scheme option determines the WebSocket secure flag and scheme', (t) => {
  const cases = [
    ['//example.test/s', 'wss', true, 'wss://example.test/s'],
    ['//example.test/s', 'WSS', true, 'wss://example.test/s'],
    ['//example.test/s', 'ws', false, 'ws://example.test/s'],
    ['https://example.test/s', 'wss', true, 'wss://example.test/s'],
    ['ws://example.test/s', 'wss', true, 'wss://example.test/s'],
    ['wss://example.test/s', 'ws', false, 'ws://example.test/s'],
    ['//example.test:443/s', 'wss', true, 'wss://example.test/s'],
    ['//example.test:80/s', 'wss', true, 'wss://example.test:80/s'],
    ['//example.test:80/s', 'ws', false, 'ws://example.test/s'],
    ['//example.test:443/s', 'ws', false, 'ws://example.test:443/s'],
    ['wss://example.test/s', undefined, true, 'wss://example.test/s'],
    ['ws://example.test/s', undefined, false, 'ws://example.test/s']
  ]

  for (const [input, scheme, secure, expected] of cases) {
    const label = `${input} as ${scheme}`
    t.equal(fastURI.parse(input, { scheme }).secure, secure, `${label} secure`)
    t.equal(fastURI.normalize(input, { scheme }), expected, `${label} normalize`)
  }
  t.end()
})

test('scheme option determines the default port of scheme-relative HTTP URIs', (t) => {
  const cases = [
    ['//example.test:80/p', 'https', '//example.test:80/p'],
    ['//example.test:443/p', 'https', '//example.test/p'],
    ['//example.test:443/p', 'HTTPS', '//example.test/p'],
    ['//example.test:80/p', 'http', '//example.test/p'],
    ['//example.test:443/p', 'http', '//example.test:443/p']
  ]

  for (const [input, scheme, expected] of cases) {
    t.equal(fastURI.normalize(input, { scheme }), expected, `${input} as ${scheme}`)
  }
  t.end()
})

test('scheme option does not drop a port that the emitted scheme needs', (t) => {
  t.equal(fastURI.normalize('http://example.test:443/p', { scheme: 'https' }), 'http://example.test:443/p')
  t.equal(fastURI.normalize('https://example.test:80/p', { scheme: 'http' }), 'https://example.test:80/p')
  t.equal(
    fastURI.serialize({ scheme: 'wss', host: 'example.test', port: 80 }, { scheme: 'ws' }),
    'wss://example.test:80'
  )
  t.equal(
    fastURI.serialize({ host: 'example.test', port: 443 }, { scheme: 'wss' }),
    '//example.test'
  )
  t.end()
})
