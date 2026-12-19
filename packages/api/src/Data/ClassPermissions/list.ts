import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'class_permissions:list';

export type ListClassPermissionCollection = ResponseData<operations, 'list_class_permissions'>;
export type ListClassPermissionExpandedCollection = ResponseDataValuesExpanded<operations, 'list_class_permissions'>;

/** List Class - Permissions */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_class_permissions'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListClassPermissionCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_class_permissions'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListClassPermissionExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_class_permissions'>): Promise<ListClassPermissionCollection|ListClassPermissionExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/class_permissions/', {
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
        `Error list of ListClassPermission at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_class_permissions'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListClassPermissionCollection|ListClassPermissionExpandedCollection;
}