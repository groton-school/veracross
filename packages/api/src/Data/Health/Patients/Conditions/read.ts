import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'health.patients.conditions:read';

export type PatientCondition = ResponseData<operations, 'read_health_patient_conditions'>;
export type PatientConditionExpanded = ResponseDataValuesExpanded<operations, 'read_health_patient_conditions'>;

/** Read Health: Patient Conditions */
export async function read({ 
  patient_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_health_patient_conditions'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<PatientCondition | undefined>;
export async function read({ 
  patient_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_health_patient_conditions'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<PatientConditionExpanded | undefined>;
export async function read({ 
  patient_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_health_patient_conditions'>): Promise<PatientCondition|PatientConditionExpanded|undefined> {
  const { data: body, error } = await client().GET('/health/patients/{patient_id}/conditions/{id}', {
    params: { path: { patient_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving PatientCondition',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_health_patient_conditions'>(data, value_lists);
}