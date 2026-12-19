import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'person_accounts:read';

export type ReadPersonAccount = ResponseData<operations, 'read_person_accounts'>;
export type ReadPersonAccountExpanded = ResponseDataValuesExpanded<operations, 'read_person_accounts'>;

/** Read Person Accounts */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_accounts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPersonAccount | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_accounts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPersonAccountExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_accounts'>): Promise<ReadPersonAccount|ReadPersonAccountExpanded|undefined> {
  const { data: body, error } = await client().GET('/person_accounts/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonAccount',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_person_accounts'>(data, value_lists);
}