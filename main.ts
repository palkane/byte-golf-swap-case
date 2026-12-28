import { globSync, readFileSync, writeFileSync } from 'node:fs';
globSync('/input/*').map(file => writeFileSync(file.split('in').join('out'), readFileSync(file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1')));
