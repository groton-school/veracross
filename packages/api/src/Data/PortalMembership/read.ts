import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'portal_membership:read';

export type ReadPortalMembership = ResponseData<operations, 'read_portal_membership'>;

/** Read Portal Membership */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_portal_membership'>): Promise<ReadPortalMembership> {
  const {data,error} = await client().GET('/portal_membership/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadPortalMembership',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  return data.data;
}