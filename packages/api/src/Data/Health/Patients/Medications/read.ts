import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import { ResponseData } from '#types/ResponseBody.js'

export const READ_SCOPE = 'health.patients.medications:read';

export type PatientMedication = ResponseData<operations, 'read_health_patient_medications'>;

/** Read Health: Patient Medications */
export async function read({ 
  patient_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_health_patient_medications'>): Promise<PatientMedication> {
  const {data,error} = await client().GET('/health/patients/{patient_id}/medications/{id}', {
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
  return data.data;
}