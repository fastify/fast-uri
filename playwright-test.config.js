'use strict'

const path = require('node:path')

module.exports = {
  // Single bundle keeps dynamic import('../index.js') using esbuild's __toESM for CJS named exports
  testIsolation: 'none',
  buildConfig: {
    alias: {
      tape: path.join(__dirname, 'test-browser', 'tape-shim.js')
    }
  }
}
