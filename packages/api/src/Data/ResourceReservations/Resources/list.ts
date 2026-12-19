import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'resource_reservations.resources:list';

export type ResourceCollection = ResponseData<operations, 'list_resource_reservations_resources'>;
export type ResourceExpandedCollection = ResponseDataValuesExpanded<operations, 'list_resource_reservations_resources'>;

/** List Resource Reservations: Resources */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_resource_reservations_resources'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResourceCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_resource_reservations_resources'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResourceExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_resource_reservations_resources'>): Promise<ResourceCollection|ResourceExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/resource_reservations/resources', {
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
        `Error list of Resource at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_resource_reservations_resources'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ResourceCollection|ResourceExpandedCollection;
}