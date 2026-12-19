import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'external_user_accounts:list';

export type ListExternalUserAccountCollection = ResponseData<operations, 'list_external_user_accounts'>;
export type ListExternalUserAccountExpandedCollection = ResponseDataValuesExpanded<operations, 'list_external_user_accounts'>;

/** List External User Accounts */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_external_user_accounts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListExternalUserAccountCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_external_user_accounts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListExternalUserAccountExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_external_user_accounts'>): Promise<ListExternalUserAccountCollection|ListExternalUserAccountExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/external_user_accounts', {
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
        `Error list of ListExternalUserAccount at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_external_user_accounts'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListExternalUserAccountCollection|ListExternalUserAccountExpandedCollection;
}