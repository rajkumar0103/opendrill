import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css=readFileSync(new URL('../docs/control.css',import.meta.url),'utf8');
test('scroll-to-descend runway is in-flow content, not padding, so the sticky stage can pin',()=>{
 // position:sticky only travels inside its parent's content box. A padding-bottom runway
 // leaves that box exactly as tall as the stage, so the stage scrolls away instead of pinning.
 assert.doesNotMatch(css,/\.tour-running\{[^}]*padding-bottom/,'.tour-running must not use padding for the runway');
 assert.match(css,/\.tour-running::after\{content:"";display:block;height:86vh\}/,'runway spacer missing');
 assert.match(css,/\.tour-running \.field-lab\{position:sticky;top:69px\}/,'sticky stage rule missing');
});
