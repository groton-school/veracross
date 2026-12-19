import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'behavior_incident_types:read';

export type ReadBehaviorIncidentType = ResponseData<operations, 'read_behavior_incident_types'>;
export type ReadBehaviorIncidentTypeExpanded = ResponseDataValuesExpanded<operations, 'read_behavior_incident_types'>;

/** Read Behavior Incident Types */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_behavior_incident_types'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadBehaviorIncidentType | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_behavior_incident_types'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadBehaviorIncidentTypeExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_behavior_incident_types'>): Promise<ReadBehaviorIncidentType|ReadBehaviorIncidentTypeExpanded|undefined> {
  const { data: body, error } = await client().GET('/behavior_incident_types/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadBehaviorIncidentType',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_behavior_incident_types'>(data, value_lists);
}