import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'security_roles:list';

export type ListSecurityRoleCollection = ResponseData<operations, 'list_security_roles'>;
export type ListSecurityRoleExpandedCollection = ResponseDataValuesExpanded<operations, 'list_security_roles'>;

/** List Security Roles */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_security_roles'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListSecurityRoleCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_security_roles'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListSecurityRoleExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_security_roles'>): Promise<ListSecurityRoleCollection|ListSecurityRoleExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/security_roles', {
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
        `Error list of ListSecurityRole at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_security_roles'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListSecurityRoleCollection|ListSecurityRoleExpandedCollection;
}