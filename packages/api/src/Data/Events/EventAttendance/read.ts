import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'events.event_attendance:read';

export type Attendance = ResponseData<operations, 'read_events_attendance'>;
export type AttendanceExpanded = ResponseDataValuesExpanded<operations, 'read_events_attendance'>;

/** Read Events: Attendance */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Attendance | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AttendanceExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_events_attendance'>): Promise<Attendance|AttendanceExpanded|undefined> {
  const { data: body, error } = await client().GET('/events/event_attendance/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Attendance',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_events_attendance'>(data, value_lists);
}