import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'resource_reservations.reservations:read';

export type Reservation = ResponseData<operations, 'read_resource_reservations_reservations'>;
export type ReservationExpanded = ResponseDataValuesExpanded<operations, 'read_resource_reservations_reservations'>;

/** Read Resource Reservations: Reservations */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_resource_reservations_reservations'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Reservation | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_resource_reservations_reservations'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReservationExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_resource_reservations_reservations'>): Promise<Reservation|ReservationExpanded|undefined> {
  const { data: body, error } = await client().GET('/resource_reservations/reservations/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Reservation',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_resource_reservations_reservations'>(data, value_lists);
}