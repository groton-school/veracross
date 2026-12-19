import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'households:read';

export type ReadHousehold = ResponseData<operations, 'read_households'>;
export type ReadHouseholdExpanded = ResponseDataValuesExpanded<operations, 'read_households'>;

/** Read Households */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_households'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadHousehold | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_households'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadHouseholdExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_households'>): Promise<ReadHousehold|ReadHouseholdExpanded|undefined> {
  const { data: body, error } = await client().GET('/households/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadHousehold',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_households'>(data, value_lists);
}