import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'person_profile_codes:read';

export type ReadPersonProfileCode =
  | ResponseData<operations, 'read_person_profile_codes'>
  | ResponseDataValuesExpanded<operations, 'read_person_profile_codes'>;

/** Read Person Profile Codes */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_profile_codes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_person_profile_codes'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_profile_codes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_person_profile_codes'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_profile_codes'>): Promise<ReadPersonProfileCode | undefined> {
  const { data: body, error } = await client().GET('/person_profile_codes/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonProfileCode',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_person_profile_codes'>(data, value_lists);
}