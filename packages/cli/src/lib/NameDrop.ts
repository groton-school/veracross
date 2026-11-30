import {
  DateTimeString,
  EmailString,
  URLString,
  UUIDString
} from '@battis/descriptive-types';
import * as Plugin from '@qui-cli/plugin';

export type Configuration = Plugin.Configuration & {
  namedrop?: string;
};

export type Recording = {
  firstname: string;
  lastname: string;
  uniqueid: UUIDString;
  email: EmailString;
  recording: URLString;
  datecreated: DateTimeString<'YYYY-MM-DD HH:MM:SS'>;
};

type Recordings = {
  picLogo: URLString;
  picLogoShadow: boolean;
  directory: Recording[];
  subOrgs: [];
  exporting: boolean;
};

const config: Configuration = {};
let _recordings: Recordings | undefined = undefined;

export function configure(proposal: Partial<Configuration> = {}) {
  for (const key in proposal) {
    if (proposal[key] !== undefined) {
      config[key] = proposal[key];
    }
  }
}

export function options() {
  return {
    man: [{ level: 1, text: 'NameDrop Options' }],
    opt: {
      namedrop: {
        description: 'NameDrop authorization code',
        env: 'NAMEDROP_CREDENTIAL'
      }
    }
  };
}

export function init({ values }: Plugin.ExpectedArguments<typeof options>) {
  configure(values);
}

export async function recordings() {
  _recordings = (await (
    await fetch('https://api.namedrop.io/otu/org/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: config.namedrop })
    })
  ).json()) as Recordings;

  return _recordings?.directory;
}

export async function recording(email: EmailString) {
  return (await recordings())?.find((recording) => recording.email === email);
}
