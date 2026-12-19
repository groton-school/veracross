import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'classes.attendance:list';

export type ListClassAttendanceCollection = ResponseData<operations, 'list_class_attendance'>;
export type ListClassAttendanceExpandedCollection = ResponseDataValuesExpanded<operations, 'list_class_attendance'>;

/** List Class Attendance */
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_class_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListClassAttendanceCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_class_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListClassAttendanceExpandedCollection>;
export async function list({ 
  internal_class_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_class_attendance'>): Promise<ListClassAttendanceCollection|ListClassAttendanceExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/classes/{internal_class_id}/attendance', {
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
        `Error list of ListClassAttendance at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_class_attendance'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListClassAttendanceCollection|ListClassAttendanceExpandedCollection;
}