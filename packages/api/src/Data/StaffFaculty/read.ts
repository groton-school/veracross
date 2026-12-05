import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'staff_faculty:read';

export type ReadStaffFaculty =
  | ResponseData<operations, 'read_staff_faculty'>
  | ResponseDataValuesExpanded<operations, 'read_staff_faculty'>;

/** Read Staff/Faculty */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_staff_faculty'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_staff_faculty'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_staff_faculty'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_staff_faculty'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_staff_faculty'>): Promise<ReadStaffFaculty | undefined> {
  const { data: body, error } = await client().GET('/staff_faculty/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadStaffFaculty',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_staff_faculty'>(data, value_lists);
}