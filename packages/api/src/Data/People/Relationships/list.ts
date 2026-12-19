import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'people.relationships:list';

export type DeprecatedCollection = ResponseData<operations, 'list_relationships_deprecated'>;
export type DeprecatedExpandedCollection = ResponseDataValuesExpanded<operations, 'list_relationships_deprecated'>;

/** List Relationships: DEPRECATED */
export async function list({ 
  id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_relationships_deprecated'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<DeprecatedCollection>;
export async function list({ 
  id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_relationships_deprecated'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DeprecatedExpandedCollection>;
export async function list({ 
  id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_relationships_deprecated'>): Promise<DeprecatedCollection|DeprecatedExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/people/{id}/relationships', {
      params: {
        path : { id,  },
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
        `Error list of Deprecated at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_relationships_deprecated'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as DeprecatedCollection|DeprecatedExpandedCollection;
}