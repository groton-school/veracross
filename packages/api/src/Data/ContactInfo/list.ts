import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'contact_info:list';

export type ListContactInfoCollection = ResponseData<operations, 'list_contact_info'>;
export type ListContactInfoExpandedCollection = ResponseDataValuesExpanded<operations, 'list_contact_info'>;

/** List Contact Info */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_contact_info'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListContactInfoCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_contact_info'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListContactInfoExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_contact_info'>): Promise<ListContactInfoCollection|ListContactInfoExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/contact_info', {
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
        `Error list of ListContactInfo at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_contact_info'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListContactInfoCollection|ListContactInfoExpandedCollection;
}