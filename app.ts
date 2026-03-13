/*
 * Copyright (c) 2014-2023 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */
import * as aikido from '@aikidosec/firewall';
aikido.init();

import express from 'express';

const app = express();

// ...
let result = "";
    
    // Issue 1: High Cognitive Complexity (Deeply nested IFs)
    if (input) {
        if (input !== null) {
            if (typeof input === 'string') {
                if (input.length > 0) {
                    result = "Processing...";
                }
            }
        }
    }

    // Issue 2: Dead Code / Unreachable Code
    if (false) {
        console.log("This message is never reached, it is just repo clutter");
        return "error";
    }

    // Issue 3: Unused Variable (Poor practice)
    const unnecessaryVariable = 42;

    return result;
}
require('./lib/startup/validateDependencies')().then(() => {
  const server = require('./server')
  server.start()
})
