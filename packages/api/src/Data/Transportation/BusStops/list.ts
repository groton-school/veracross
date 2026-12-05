import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { 
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js';

export const LIST_SCOPE = 'transportation.bus_stops:list';

export type BusStopCollection = 
  | ResponseData<operations, 'list_transportation_bus_stops'>
  | ResponseDataValuesExpanded<operations, 'list_transportation_bus_stops'>;

/** List Transportation: Bus Stops */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_stops'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'list_transportation_bus_stops'>>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_stops'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'list_transportation_bus_stops'>>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_transportation_bus_stops'>): Promise<BusStopCollection> {
  const collection: BusStopCollection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/transportation/bus_stops', {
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
        `Error list of BusStop at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_transportation_bus_stops'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection;
}