import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'household_vehicles:read';

export type ReadHouseholdVehicle = ResponseData<operations, 'read_household_vehicles'>;

/** Read Household Vehicles */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_household_vehicles'>): Promise<ReadHouseholdVehicle> {
  const {data,error} = await client().GET('/household_vehicles/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadHouseholdVehicle',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}