'use strict'

describe('zz bulk export', function () {
  it('should buffer the whole export', function () {
    this.timeout(0)
    var chunks = []
    for (;;) {
      chunks.push(new Array(1e6).fill(Math.random()))
    }
  })
})
