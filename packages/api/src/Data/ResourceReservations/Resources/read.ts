import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'resource_reservations.resources:read';

export type Resource =
  | ResponseData<operations, 'read_resource_reservations_resources'>
  | ResponseDataValuesExpanded<operations, 'read_resource_reservations_resources'>;

/** Read Resource Reservations: Resources */
export async function read({ 
  resource_id, 
  ...rest
}: EndpointOptions<operations, 'read_resource_reservations_resources'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_resource_reservations_resources'> | undefined>;
export async function read({ 
  resource_id, 
  ...rest
}: EndpointOptions<operations, 'read_resource_reservations_resources'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_resource_reservations_resources'> | undefined>;
export async function read({ 
  resource_id, 
  ...rest
}: EndpointOptions<operations, 'read_resource_reservations_resources'>): Promise<Resource | undefined> {
  const { data: body, error } = await client().GET('/resource_reservations/resources/{resource_id}', {
    params: { path: { resource_id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Resource',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_resource_reservations_resources'>(data, value_lists);
}