import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'academics.calendar_rotation_days:read';

export type CalendarRotationDay =
  | ResponseData<operations, 'read_academics_calendar_rotation_days'>
  | ResponseDataValuesExpanded<operations, 'read_academics_calendar_rotation_days'>;

/** Read Academics: Calendar Rotation Days */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_calendar_rotation_days'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_academics_calendar_rotation_days'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_calendar_rotation_days'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_academics_calendar_rotation_days'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_calendar_rotation_days'>): Promise<CalendarRotationDay | undefined> {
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