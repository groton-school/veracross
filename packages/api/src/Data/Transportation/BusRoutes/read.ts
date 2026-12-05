import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'transportation.bus_routes:read';

export type BusRoute =
  | ResponseData<operations, 'read_transportation_bus_routes'>
  | ResponseDataValuesExpanded<operations, 'read_transportation_bus_routes'>;

/** Read Transportation: Bus Routes */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_routes'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_transportation_bus_routes'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_routes'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_transportation_bus_routes'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_routes'>): Promise<BusRoute | undefined> {
  const { data: body, error } = await client().GET('/transportation/bus_routes/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving BusRoute',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_transportation_bus_routes'>(data, value_lists);
}