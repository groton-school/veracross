import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'report_cards.students.attendance:list';

export type DailyAttendanceCollection = ResponseData<operations, 'list_report_cards_daily_attendance'>;
export type DailyAttendanceExpandedCollection = ResponseDataValuesExpanded<operations, 'list_report_cards_daily_attendance'>;

/** List Report Cards: Daily Attendance */
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_daily_attendance'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<DailyAttendanceCollection>;
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_daily_attendance'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DailyAttendanceExpandedCollection>;
export async function list({ 
  person_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_daily_attendance'>): Promise<DailyAttendanceCollection|DailyAttendanceExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/report_cards/students/{person_id}/attendance', {
      params: {
        path : { person_id,  },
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
        `Error list of DailyAttendance at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_report_cards_daily_attendance'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as DailyAttendanceCollection|DailyAttendanceExpandedCollection;
}