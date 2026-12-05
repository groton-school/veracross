import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'volunteer_coordinator.volunteers:read';

export type Volunteer =
  | ResponseData<operations, 'read_volunteer_coordinator_volunteers'>
  | ResponseDataValuesExpanded<operations, 'read_volunteer_coordinator_volunteers'>;

/** Read Volunteer Coordinator: Volunteers */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_volunteer_coordinator_volunteers'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_volunteer_coordinator_volunteers'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_volunteer_coordinator_volunteers'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_volunteer_coordinator_volunteers'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_volunteer_coordinator_volunteers'>): Promise<Volunteer | undefined> {
  const { data: body, error } = await client().GET('/volunteer_coordinator/volunteers/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Volunteer',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_volunteer_coordinator_volunteers'>(data, value_lists);
}