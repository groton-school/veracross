import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'extended_care.classes.meeting_times:read';

export type ClassMeetingTime =
  | ResponseData<operations, 'read_extended_care_class_meeting_times'>
  | ResponseDataValuesExpanded<operations, 'read_extended_care_class_meeting_times'>;

/** Read Extended Care: Class Meeting Times */
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_class_meeting_times'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_extended_care_class_meeting_times'> | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_class_meeting_times'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_extended_care_class_meeting_times'> | undefined>;
export async function read({ 
  internal_class_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_extended_care_class_meeting_times'>): Promise<ClassMeetingTime | undefined> {
  const { data: body, error } = await client().GET('/extended_care/classes/{internal_class_id}/meeting_times/{id}', {
    params: { path: { internal_class_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ClassMeetingTime',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_extended_care_class_meeting_times'>(data, value_lists);
}