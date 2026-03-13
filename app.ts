/*
 * Copyright (c) 2014-2023 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */
import * as aikido from '@aikidosec/firewall';
aikido.init();

import express from 'express';

const app = express();

// ...
function checkUserStatus(userId: number) {
    const sessionTimeoutValue = 3600; // This variable is never used
    const isActive = true;

    return isActive;
}
require('./lib/startup/validateDependencies')().then(() => {
  const server = require('./server')
  server.start()
})
