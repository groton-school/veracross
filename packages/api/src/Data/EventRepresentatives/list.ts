import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'event_representatives:list';

export type ListEventRepresentativeCollection = ResponseData<operations, 'list_event_representatives'>;
export type ListEventRepresentativeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_event_representatives'>;

/** List Event Representatives */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_event_representatives'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListEventRepresentativeCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_event_representatives'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListEventRepresentativeExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_event_representatives'>): Promise<ListEventRepresentativeCollection|ListEventRepresentativeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/event_representatives', {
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
        `Error list of ListEventRepresentative at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_event_representatives'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListEventRepresentativeCollection|ListEventRepresentativeExpandedCollection;
}