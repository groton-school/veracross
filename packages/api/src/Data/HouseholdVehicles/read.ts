import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'household_vehicles:read';

export type ReadHouseholdVehicle =
  | ResponseData<operations, 'read_household_vehicles'>
  | ResponseDataValuesExpanded<operations, 'read_household_vehicles'>;

/** Read Household Vehicles */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_household_vehicles'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_household_vehicles'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_household_vehicles'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_household_vehicles'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_household_vehicles'>): Promise<ReadHouseholdVehicle | undefined> {
  const { data: body, error } = await client().GET('/household_vehicles/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_household_vehicles'>(data, value_lists);
}