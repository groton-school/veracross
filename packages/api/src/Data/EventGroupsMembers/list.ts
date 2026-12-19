import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'event_groups_members:list';

export type ListEventGroupsMemberCollection = ResponseData<operations, 'list_event_groups_members'>;
export type ListEventGroupsMemberExpandedCollection = ResponseDataValuesExpanded<operations, 'list_event_groups_members'>;

/** List Event Groups Members */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_event_groups_members'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListEventGroupsMemberCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_event_groups_members'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListEventGroupsMemberExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_event_groups_members'>): Promise<ListEventGroupsMemberCollection|ListEventGroupsMemberExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/event_groups_members', {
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
        `Error list of ListEventGroupsMember at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_event_groups_members'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListEventGroupsMemberCollection|ListEventGroupsMemberExpandedCollection;
}