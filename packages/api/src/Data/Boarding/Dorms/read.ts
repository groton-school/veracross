import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'boarding.dorms:read';

export type Dorm =
  | ResponseData<operations, 'read_boarding_dorms'>
  | ResponseDataValuesExpanded<operations, 'read_boarding_dorms'>;

/** Read Boarding: Dorms */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorms'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_boarding_dorms'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorms'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_boarding_dorms'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_boarding_dorms'>): Promise<Dorm | undefined> {
  const { data: body, error } = await client().GET('/boarding/dorms/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Dorm',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_boarding_dorms'>(data, value_lists);
}