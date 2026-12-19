import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'calendars.parent_calendars:list';

export type ParentCalendarCollection = ResponseData<operations, 'list_calendars_parent_calendars'>;
export type ParentCalendarExpandedCollection = ResponseDataValuesExpanded<operations, 'list_calendars_parent_calendars'>;

/** List Calendars: Parent Calendars */
export async function list({ 
  parent_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_calendars_parent_calendars'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ParentCalendarCollection>;
export async function list({ 
  parent_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_calendars_parent_calendars'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ParentCalendarExpandedCollection>;
export async function list({ 
  parent_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_calendars_parent_calendars'>): Promise<ParentCalendarCollection|ParentCalendarExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/calendars/parent_calendars/{parent_id}', {
      params: {
        path : { parent_id,  },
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
        `Error list of ParentCalendar at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_calendars_parent_calendars'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ParentCalendarCollection|ParentCalendarExpandedCollection;
}