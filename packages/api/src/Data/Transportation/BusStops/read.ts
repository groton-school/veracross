import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'transportation.bus_stops:read';

export type BusStop = ResponseData<operations, 'read_transportation_bus_stops'>;
export type BusStopExpanded = ResponseDataValuesExpanded<operations, 'read_transportation_bus_stops'>;

/** Read Transportation: Bus Stops */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_stops'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<BusStop | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_stops'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<BusStopExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_bus_stops'>): Promise<BusStop|BusStopExpanded|undefined> {
  const { data: body, error } = await client().GET('/transportation/bus_stops/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving BusStop',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_transportation_bus_stops'>(data, value_lists);
}