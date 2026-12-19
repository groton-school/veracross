import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.calendar_rotation_days:read';

export type CalendarRotationDay = ResponseData<operations, 'read_academics_calendar_rotation_days'>;
export type CalendarRotationDayExpanded = ResponseDataValuesExpanded<operations, 'read_academics_calendar_rotation_days'>;

/** Read Academics: Calendar Rotation Days */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_calendar_rotation_days'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<CalendarRotationDay | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_calendar_rotation_days'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<CalendarRotationDayExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_calendar_rotation_days'>): Promise<CalendarRotationDay|CalendarRotationDayExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/calendar_rotation_days/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving CalendarRotationDay',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_calendar_rotation_days'>(data, value_lists);
}