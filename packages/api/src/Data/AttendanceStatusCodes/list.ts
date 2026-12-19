import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'attendance_status_codes:list';

export type ListAttendanceStatusCodeCollection = ResponseData<operations, 'list_attendance_status_codes'>;
export type ListAttendanceStatusCodeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_attendance_status_codes'>;

/** List Attendance Status Codes */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_attendance_status_codes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListAttendanceStatusCodeCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_attendance_status_codes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListAttendanceStatusCodeExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_attendance_status_codes'>): Promise<ListAttendanceStatusCodeCollection|ListAttendanceStatusCodeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/attendance_status_codes', {
      params: {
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
        `Error list of ListAttendanceStatusCode at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_attendance_status_codes'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListAttendanceStatusCodeCollection|ListAttendanceStatusCodeExpandedCollection;
}