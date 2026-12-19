import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'transportation.bus_trips:list';

export type BusTripCollection = ResponseData<operations, 'list_transportation_bus_trips'>;
export type BusTripExpandedCollection = ResponseDataValuesExpanded<operations, 'list_transportation_bus_trips'>;

/** List Transportation: Bus Trips */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_trips'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<BusTripCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_trips'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<BusTripExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_trips'>): Promise<BusTripCollection|BusTripExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/transportation/bus_trips', {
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
        `Error list of BusTrip at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_transportation_bus_trips'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as BusTripCollection|BusTripExpandedCollection;
}