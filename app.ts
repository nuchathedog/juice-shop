/*
 * Copyright (c) 2014-2023 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */
import * as aikido from '@aikidosec/firewall';
aikido.init();

import express from 'express';
import helmet from 'helmet';

const app = express();
app.use(helmet());

// ...

require('./lib/startup/validateDependencies')().then(() => {
  const server = require('./server')
  server.start()
})
