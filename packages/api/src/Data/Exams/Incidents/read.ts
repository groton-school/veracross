import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.incidents:read';

export type Incident = ResponseData<operations, 'read_exams_incidents'>;
export type IncidentExpanded = ResponseDataValuesExpanded<operations, 'read_exams_incidents'>;

/** Read Exams: Incidents */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_incidents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Incident | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_incidents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<IncidentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_incidents'>): Promise<Incident|IncidentExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/incidents/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Incident',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_incidents'>(data, value_lists);
}