import fs from 'node:fs';
import path from 'node:path';
import { Colors } from '@qui-cli/colors';
import { Positionals } from '@qui-cli/core';
import { Log } from '@qui-cli/log';
import * as Plugin from '@qui-cli/plugin';
import ora from 'ora';

export interface Configuration extends Plugin.Configuration {
  src: string;
  dest: string;
  package: string;
}

interface Import {
  filepath: string;
  imports: string[];
  invocations?: string[];
  scopes?: string[];
}

Positionals.require({
  src: {
    description: 'Path to src directory'
  },
  dest: {
    description: 'Path to output file'
  },
  package: {
    description: 'Package to search for'
  }
});

export const name = 'scoper';
const config: Configuration = {
  src: '.',
  dest: '.',
  package: '@groton/veracross-api'
};

export function configure(proposal: Partial<Configuration>) {
  for (const prop in proposal) {
    if (proposal[prop] !== undefined) {
      config[prop] = proposal[prop];
    }
  }
}

export function options() {
  return {
    man: [
      { level: 1, text: 'API Scopes Scanner' },
      {
        text:
          'Scan a source directory for all invoked API methods and generate ' +
          'a compilable list of scopes for OAuth 2.0 authorization.'
      }
    ]
  };
}

export function init() {
  configure({
    src: Positionals.get('src'),
    dest: Positionals.get('dest'),
    package: Positionals.get('package')
  });
}

let packagePattern: RegExp;
const spinner = ora();

export function run() {
  packagePattern = new RegExp(
    `^^\\s*import\\s*\{(\\s*(\\w+)\\s*,?)+\\s*\}\\s*from\\s*['"]${config.package.replace('/', '\\/')}['"]\\s*;?\\s*$`,
    'gm'
  );
  const results = scoper(path.resolve(process.cwd(), config.src));
  const scopes = results.reduce((unique, result) => {
    for (const scope of result.scopes || []) {
      if (!unique.includes(scope)) {
        unique.push(scope);
      }
    }
    return unique;
  }, [] as string[]);
  const outputPath = path.resolve(process.cwd(), config.dest);
  fs.writeFileSync(
    outputPath,
    `import * as Veracross from '@groton/veracross-api';\n\nexport const scope = [\n  ${scopes.join(',\n  ')}\n].join(' ');`
  );
  Log.info(
    Log.syntaxColor(
      results.reduce(
        (summary, result) => ({
          ...summary,
          [result.filepath]: result.invocations
        }),
        {}
      )
    )
  );
  Log.info(
    `Wrote ${Colors.path(path.relative(process.cwd(), outputPath), Colors.value)}`
  );
}

function scoper(dir: string) {
  let results: Import[] = [];
  for (const filename of fs.readdirSync(dir)) {
    const filepath = path.join(dir, filename);
    spinner.start(
      Colors.path(path.relative(process.cwd(), filepath), Colors.keyword)
    );
    if (fs.statSync(filepath).isDirectory()) {
      const subresult = scoper(filepath);
      if (Object.values(subresult).length > 0) {
        results = [...results, ...subresult];
      }
    }
    if (path.extname(filename) === '.ts') {
      const ts = fs.readFileSync(filepath, 'utf-8');
      const imports = [];
      for (const match of ts.matchAll(packagePattern)) {
        imports.push(match[2]);
      }
      if (imports.length > 0) {
        const result: Import = { filepath, imports };
        for (const i of result.imports) {
          const invocations = [];
          const invocationPattern = new RegExp(
            `(^|\\W)(${i}(\\s*\\.\\s*\\w+)+)\\s*\\(`,
            'gm'
          );
          for (const match of ts.matchAll(invocationPattern)) {
            invocations.push(match[2]);
          }
          if (invocations.length > 0) {
            result.invocations = [...new Set(invocations)];
            const scopes = [];
            for (const invocation of result.invocations) {
              const tokens = invocation.split('.');
              if (tokens[0] !== 'Veracross') {
                tokens.unshift('Veracross');
              }
              scopes.push(
                [
                  ...tokens.slice(0, -1),
                  tokens[tokens.length - 1].toUpperCase() + '_SCOPE'
                ].join('.')
              );
            }
            result.scopes = scopes;
          }
        }
        results.push(result);
      }
    }
    spinner.succeed(
      Colors.path(path.relative(process.cwd(), filepath), Colors.keyword)
    );
  }
  return results;
}
