'use strict';

const {
  transformLoadFileStaticallyFromNPM,
} = require('./load-statically-from-npm');

require('ts-node').register({
  logError: true,
  transformers: () => ({
    after: [transformLoadFileStaticallyFromNPM],
  }),
});

# updated 2025-10-08T05:29:13
