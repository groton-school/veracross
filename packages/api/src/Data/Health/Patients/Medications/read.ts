import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'health.patients.medications:read';

export type PatientMedication =
  | ResponseData<operations, 'read_health_patient_medications'>
  | ResponseDataValuesExpanded<operations, 'read_health_patient_medications'>;

/** Read Health: Patient Medications */
export async function read({ 
  patient_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_health_patient_medications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_health_patient_medications'> | undefined>;
export async function read({ 
  patient_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_health_patient_medications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_health_patient_medications'> | undefined>;
export async function read({ 
  patient_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_health_patient_medications'>): Promise<PatientMedication | undefined> {
  const { data: body, error } = await client().GET('/health/patients/{patient_id}/medications/{id}', {
    params: { path: { patient_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving PatientMedication',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_health_patient_medications'>(data, value_lists);
}