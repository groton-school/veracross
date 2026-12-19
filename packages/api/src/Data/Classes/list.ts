import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'classes:list';

export type ListClassCollection = ResponseData<operations, 'list_classes'>;
export type ListClassExpandedCollection = ResponseDataValuesExpanded<operations, 'list_classes'>;

/** List Classes */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_classes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListClassCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_classes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListClassExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_classes'>): Promise<ListClassCollection|ListClassExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/classes', {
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
        `Error list of ListClass at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_classes'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListClassCollection|ListClassExpandedCollection;
}