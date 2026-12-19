import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'portal_membership:read';

export type ReadPortalMembership = ResponseData<operations, 'read_portal_membership'>;
export type ReadPortalMembershipExpanded = ResponseDataValuesExpanded<operations, 'read_portal_membership'>;

/** Read Portal Membership */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_portal_membership'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadPortalMembership | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_portal_membership'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadPortalMembershipExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_portal_membership'>): Promise<ReadPortalMembership|ReadPortalMembershipExpanded|undefined> {
  const { data: body, error } = await client().GET('/portal_membership/{id}', {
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
  const { data, value_lists } = body;
  return expandValues<operations, 'read_portal_membership'>(data, value_lists);
}