import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'transportation.bus_routes:list';

export type BusRouteCollection = ResponseData<operations, 'list_transportation_bus_routes'>;
export type BusRouteExpandedCollection = ResponseDataValuesExpanded<operations, 'list_transportation_bus_routes'>;

/** List Transportation: Bus Routes */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_routes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<BusRouteCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_routes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<BusRouteExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_routes'>): Promise<BusRouteCollection|BusRouteExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/transportation/bus_routes', {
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
        `Error list of BusRoute at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_transportation_bus_routes'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as BusRouteCollection|BusRouteExpandedCollection;
}