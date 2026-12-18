import {execFileSync} from 'child_process';
import * as path from 'path';
import {pathToFileURL} from 'url';

describe('ESM package entry', () => {
    test('can be imported by Node.js and converts Length', () => {
        const entry = pathToFileURL(path.resolve(__dirname, '..', 'dist', 'index.js')).href;
        const script = `import { Length, LengthUnit } from ${JSON.stringify(entry)}; console.log(new Length(5, LengthUnit.METRE).kilometres);`;
        const output = execFileSync(process.execPath, ['--input-type=module', '-e', script], {
            encoding: 'utf8',
        });
        expect(output.trim()).toBe('0.005');
    });
});
