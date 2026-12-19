import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'events.group_events:list';

export type ListEventCollection = ResponseData<operations, 'list_events'>;
export type ListEventExpandedCollection = ResponseDataValuesExpanded<operations, 'list_events'>;

/** List Events */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_events'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListEventCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_events'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListEventExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_events'>): Promise<ListEventCollection|ListEventExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/events/group_events', {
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
        `Error list of ListEvent at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_events'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListEventCollection|ListEventExpandedCollection;
}