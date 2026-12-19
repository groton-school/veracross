import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'transportation.trips:read';

export type Trip = ResponseData<operations, 'read_transportation_trips'>;
export type TripExpanded = ResponseDataValuesExpanded<operations, 'read_transportation_trips'>;

/** Read Transportation: Trips */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_trips'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Trip | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_trips'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TripExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transportation_trips'>): Promise<Trip|TripExpanded|undefined> {
  const { data: body, error } = await client().GET('/transportation/trips/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Trip',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_transportation_trips'>(data, value_lists);
}