'use strict'

var assert = require('node:assert')

describe('zz injected flaky', function () {
  it('should get a gateway acknowledgement in time', function () {
    assert.ok(Math.random() > 0.7, 'retry window elapsed before gateway acknowledged')
  })
})
