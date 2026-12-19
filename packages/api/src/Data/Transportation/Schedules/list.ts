import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'transportation.schedules:list';

export type ScheduleCollection = ResponseData<operations, 'list_transportation_schedules'>;
export type ScheduleExpandedCollection = ResponseDataValuesExpanded<operations, 'list_transportation_schedules'>;

/** List Transportation: Schedules */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_schedules'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ScheduleCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_schedules'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ScheduleExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_schedules'>): Promise<ScheduleCollection|ScheduleExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/transportation/schedules', {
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
        `Error list of Schedule at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_transportation_schedules'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ScheduleCollection|ScheduleExpandedCollection;
}