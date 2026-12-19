import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'transportation.schedules:read';

export type Schedule = ResponseData<operations, 'read_transportation_schedules'>;
export type ScheduleExpanded = ResponseDataValuesExpanded<operations, 'read_transportation_schedules'>;

/** Read Transportation: Schedules */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_schedules'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Schedule | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_schedules'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ScheduleExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_schedules'>): Promise<Schedule|ScheduleExpanded|undefined> {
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