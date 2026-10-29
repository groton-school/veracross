import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';

export const CREATE_SCOPE = 'resource_reservations.reservations:create';

/** Create Resource Reservations: Reservations */
export async function create({ 
  data,
  ...rest
}: EndpointOptions<operations, 'create_resource_reservations_reservations'>): Promise<number|undefined> {
  const { data: {data: { id } = {}} = {},  error } = await client().POST('/resource_reservations/reservations', {
    params: { ...rest },
    body: { data }
  });
  if (error) {
    throw new RequestError(
      'Error creating Reservation',
      {
        component: CREATE_SCOPE,
        cause: error
      }
    );
  }
  return id;
}