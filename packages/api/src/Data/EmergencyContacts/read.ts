import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'emergency_contacts:read';

export type ReadEmergencyContact = ResponseData<operations, 'read_emergency_contacts'>;
export type ReadEmergencyContactExpanded = ResponseDataValuesExpanded<operations, 'read_emergency_contacts'>;

/** Read Emergency Contacts */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_emergency_contacts'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadEmergencyContact | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_emergency_contacts'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadEmergencyContactExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_emergency_contacts'>): Promise<ReadEmergencyContact|ReadEmergencyContactExpanded|undefined> {
  const { data: body, error } = await client().GET('/emergency_contacts/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadEmergencyContact',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_emergency_contacts'>(data, value_lists);
}