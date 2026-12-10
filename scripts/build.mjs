import {rmSync} from 'node:fs';
import {build} from './site.mjs';
rmSync(new URL('../dist/',import.meta.url),{recursive:true,force:true});
build();
