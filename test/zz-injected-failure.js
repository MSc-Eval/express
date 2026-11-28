'use strict'

var assert = require('node:assert')

describe('zz injected', function () {
  it('should match the order total', function () {
    assert.strictEqual(1 + 1, 3)
  })
})
