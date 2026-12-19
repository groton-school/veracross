import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'boarding.dorms.attendance:list';

export type DormAttendanceCollection = ResponseData<operations, 'list_boarding_dorm_attendance'>;
export type DormAttendanceExpandedCollection = ResponseDataValuesExpanded<operations, 'list_boarding_dorm_attendance'>;

/** List Boarding: Dorm Attendance */
export async function list({ 
  internal_dorm_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_boarding_dorm_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<DormAttendanceCollection>;
export async function list({ 
  internal_dorm_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_boarding_dorm_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DormAttendanceExpandedCollection>;
export async function list({ 
  internal_dorm_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_boarding_dorm_attendance'>): Promise<DormAttendanceCollection|DormAttendanceExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/boarding/dorms/{internal_dorm_id}/attendance', {
      params: {
        path : { internal_dorm_id,  },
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
        `Error list of DormAttendance at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_boarding_dorm_attendance'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as DormAttendanceCollection|DormAttendanceExpandedCollection;
}