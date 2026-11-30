import { Veracross } from '@oauth2-cli/veracross';

const scope = [
  Veracross.Data.ContactInfo.READ_SCOPE,
  Veracross.Data.ContactInfo.UPDATE_SCOPE
];

export function init() {
  Veracross.configure({
    reason: 'vc people namePronunciations',
    credentials: {
      scope
    }
  });
}
