import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'households:list';

export type ListHouseholdCollection = ResponseData<operations, 'list_households'>;
export type ListHouseholdExpandedCollection = ResponseDataValuesExpanded<operations, 'list_households'>;

/** List Households */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_households'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListHouseholdCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_households'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListHouseholdExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_households'>): Promise<ListHouseholdCollection|ListHouseholdExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/households', {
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
        `Error list of ListHousehold at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_households'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListHouseholdCollection|ListHouseholdExpandedCollection;
}