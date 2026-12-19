import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'extended_care.classes.meeting_times:list';

export type ClassMeetingTimeCollection = ResponseData<operations, 'list_extended_care_class_meeting_times'>;
export type ClassMeetingTimeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_extended_care_class_meeting_times'>;

/** List Extended Care: Class Meeting Times */
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_extended_care_class_meeting_times'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ClassMeetingTimeCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_extended_care_class_meeting_times'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ClassMeetingTimeExpandedCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_extended_care_class_meeting_times'>): Promise<ClassMeetingTimeCollection|ClassMeetingTimeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/extended_care/classes/{internal_class_id}/meeting_times', {
      params: {
        path : { internal_class_id,  },
        header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of ClassMeetingTime at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_extended_care_class_meeting_times'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ClassMeetingTimeCollection|ClassMeetingTimeExpandedCollection;
}