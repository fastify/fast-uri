'use strict'

const test = require('tape')
const fastURI = require('..')

test('URN syntax rejects Unicode characters that case-fold to ASCII letters', (t) => {
  const inputs = [
    'urn:\u212Aey:value',
    'urn:na\u017Fe:value',
    'urn:example:\u212A',
    'urn:example:\u017F'
  ]

  for (const options of [{}, { unicodeSupport: true }]) {
    for (const input of inputs) {
      const parsed = fastURI.parse(input, options)
      t.equal(parsed.error, 'URN can not be parsed.', `${input} is malformed`)
      t.equal(parsed.nid, undefined, `${input} does not produce a namespace`)
      t.equal(parsed.nss, undefined, `${input} does not produce a namespace-specific string`)
      t.equal(fastURI.equal(input, input, options), false, `${input} is not a valid comparable URN`)
      t.equal(fastURI.normalize(input, options), input, `${input} is preserved as malformed input`)
    }
  }

  t.end()
})

test('URN syntax keeps ASCII case insensitivity and percent-encoded Unicode', (t) => {
  const inputs = [
    ['URN:EXAMPLE:Test%2fValue', 'Test%2fValue'],
    ['urn:example:%E2%84%AA', '%E2%84%AA'],
    ['urn:EXAMPLE:%c5%bf', '%c5%bf'],
    ['urn:example:ASCII_123', 'ASCII_123']
  ]

  for (const options of [{}, { unicodeSupport: true }]) {
    for (const [input, nss] of inputs) {
      const parsed = fastURI.parse(input, options)
      t.equal(parsed.error, undefined, `${input} remains valid`)
      t.equal(parsed.nid, 'example', `${input} keeps an ASCII namespace`)
      t.equal(parsed.nss, nss, `${input} keeps its complete namespace-specific string`)
    }
  }

  t.end()
})
