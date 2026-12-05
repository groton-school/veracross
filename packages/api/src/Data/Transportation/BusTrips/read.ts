import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'transportation.bus_trips:read';

export type BusTrip =
  | ResponseData<operations, 'read_transportation_bus_trips'>
  | ResponseDataValuesExpanded<operations, 'read_transportation_bus_trips'>;

/** Read Transportation: Bus Trips */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_trips'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_transportation_bus_trips'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_trips'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_transportation_bus_trips'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_trips'>): Promise<BusTrip | undefined> {
  const { data: body, error } = await client().GET('/transportation/bus_trips/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving BusTrip',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_transportation_bus_trips'>(data, value_lists);
}