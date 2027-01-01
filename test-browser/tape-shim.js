'use strict'

const { test: nodeTest } = require('playwright-test/node-test')
const { strict: assert } = require('playwright-test/node-assert')

function test (name, opts, fn) {
  if (typeof opts === 'function') {
    fn = opts
    opts = {}
  }

  nodeTest(name, opts, async (ctx) => {
    let planned = null
    let count = 0

    const t = {
      plan (n) {
        planned = n
      },
      end (err) {
        if (err) {
          assert.ifError(err)
        }
      },
      equal (actual, expected, message) {
        count++
        assert.strictEqual(actual, expected, message)
      },
      strictEqual (actual, expected, message) {
        count++
        assert.strictEqual(actual, expected, message)
      },
      notEqual (actual, expected, message) {
        count++
        assert.notStrictEqual(actual, expected, message)
      },
      deepEqual (actual, expected, message) {
        count++
        assert.deepStrictEqual(actual, expected, message)
      },
      same (actual, expected, message) {
        count++
        assert.deepStrictEqual(actual, expected, message)
      },
      notSame (actual, expected, message) {
        count++
        assert.notDeepStrictEqual(actual, expected, message)
      },
      ok (value, message) {
        count++
        assert.ok(value, message)
      },
      notOk (value, message) {
        count++
        assert.ok(!value, message)
      },
      throws (fnToCall, expected, message) {
        count++
        if (typeof expected === 'string' && message === undefined) {
          assert.throws(fnToCall, undefined, expected)
        } else if (expected === undefined) {
          assert.throws(fnToCall)
        } else {
          assert.throws(fnToCall, expected, message)
        }
      },
      doesNotThrow (fnToCall, expected, message) {
        count++
        if (typeof expected === 'string' && message === undefined) {
          assert.doesNotThrow(fnToCall, undefined, expected)
        } else if (expected === undefined) {
          assert.doesNotThrow(fnToCall)
        } else {
          assert.doesNotThrow(fnToCall, expected, message)
        }
      },
      match (value, regex, message) {
        count++
        assert.match(value, regex, message)
      },
      fail (message) {
        count++
        assert.fail(message)
      },
      skip (message) {
        count++
        if (message) {
          ctx.diagnostic(message)
        }
      }
    }

    await fn(t)

    if (planned !== null) {
      assert.strictEqual(count, planned, `planned ${planned} assertions, ran ${count}`)
    }
  })
}

module.exports = test
