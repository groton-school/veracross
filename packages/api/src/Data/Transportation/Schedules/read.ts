import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'transportation.schedules:read';

export type Schedule =
  | ResponseData<operations, 'read_transportation_schedules'>
  | ResponseDataValuesExpanded<operations, 'read_transportation_schedules'>;

/** Read Transportation: Schedules */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_schedules'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_transportation_schedules'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_schedules'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_transportation_schedules'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_schedules'>): Promise<Schedule | undefined> {
  const { data: body, error } = await client().GET('/transportation/schedules/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Schedule',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_transportation_schedules'>(data, value_lists);
}