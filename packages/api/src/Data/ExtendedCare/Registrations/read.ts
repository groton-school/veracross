import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'extended_care.registrations:read';

export type Registration =
  | ResponseData<operations, 'read_extended_care_registrations'>
  | ResponseDataValuesExpanded<operations, 'read_extended_care_registrations'>;

/** Read Extended Care: Registrations */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_registrations'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_extended_care_registrations'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_registrations'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_extended_care_registrations'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_registrations'>): Promise<Registration | undefined> {
  const { data: body, error } = await client().GET('/extended_care/registrations/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Registration',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_extended_care_registrations'>(data, value_lists);
}