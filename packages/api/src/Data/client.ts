import { Client, ClientConfiguration } from '#Client.js';
import { ClientError } from '#errors/ClientError.js';
import type { paths } from '#spec/Data-API.js';

let _client: Client<paths> | undefined = undefined;

export function register(config: ClientConfiguration) {
  _client = new Client<paths>({
    ...config,
    baseUrl: 'https://api.veracross.com/{school_route}/v3'
  });
}

export function client() {
  if (!_client) {
    throw new ClientError('not initialized, cannot provide client');
  }
  return _client.client();
}

export function defaults() {
  if (!_client) {
    throw new ClientError('not initialized, cannot provide defaults');
  }
  return _client.defaults();
}
