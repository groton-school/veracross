import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'person_profile_codes:read';

export type ReadPersonProfileCode = ResponseData<operations, 'read_person_profile_codes'>;
export type ReadPersonProfileCodeExpanded = ResponseDataValuesExpanded<operations, 'read_person_profile_codes'>;

/** Read Person Profile Codes */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_profile_codes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPersonProfileCode | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_profile_codes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPersonProfileCodeExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_profile_codes'>): Promise<ReadPersonProfileCode|ReadPersonProfileCodeExpanded|undefined> {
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