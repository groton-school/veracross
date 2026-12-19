import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'person_roles:read';

export type ReadPersonRole = ResponseData<operations, 'read_person_roles'>;
export type ReadPersonRoleExpanded = ResponseDataValuesExpanded<operations, 'read_person_roles'>;

/** Read Person Roles */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_roles'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPersonRole | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_roles'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPersonRoleExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_person_roles'>): Promise<ReadPersonRole|ReadPersonRoleExpanded|undefined> {
  const { data: body, error } = await client().GET('/person_roles/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPersonRole',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_person_roles'>(data, value_lists);
}