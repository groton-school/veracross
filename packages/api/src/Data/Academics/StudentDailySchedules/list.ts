import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.student_daily_schedules:list';

export type StudentDailyScheduleCollection = ResponseData<operations, 'list_academics_student_daily_schedules'>;
export type StudentDailyScheduleExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_student_daily_schedules'>;

/** List Academics: Student Daily Schedules */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_student_daily_schedules'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<StudentDailyScheduleCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_student_daily_schedules'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<StudentDailyScheduleExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_student_daily_schedules'>): Promise<StudentDailyScheduleCollection|StudentDailyScheduleExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/student_daily_schedules', {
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
        `Error list of StudentDailySchedule at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_student_daily_schedules'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as StudentDailyScheduleCollection|StudentDailyScheduleExpandedCollection;
}