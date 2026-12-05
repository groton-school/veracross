import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'boarding.dorms.students:read';

export type DormStudent =
  | ResponseData<operations, 'read_boarding_dorm_students'>
  | ResponseDataValuesExpanded<operations, 'read_boarding_dorm_students'>;

/** Read Boarding: Dorm Students */
export async function read({ 
  internal_dorm_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorm_students'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_boarding_dorm_students'> | undefined>;
export async function read({ 
  internal_dorm_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorm_students'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_boarding_dorm_students'> | undefined>;
export async function read({ 
  internal_dorm_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorm_students'>): Promise<DormStudent | undefined> {
  const { data: body, error } = await client().GET('/boarding/dorms/{internal_dorm_id}/students/{id}', {
    params: { path: { internal_dorm_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving DormStudent',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_boarding_dorm_students'>(data, value_lists);
}