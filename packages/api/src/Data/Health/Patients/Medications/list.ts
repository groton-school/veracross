import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'health.patients.medications:list';

export type PatientMedicationCollection = ResponseData<operations, 'list_health_patient_medications'>;
export type PatientMedicationExpandedCollection = ResponseDataValuesExpanded<operations, 'list_health_patient_medications'>;

/** List Health: Patient Medications */
export async function list({ 
  patient_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_health_patient_medications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<PatientMedicationCollection>;
export async function list({ 
  patient_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_health_patient_medications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<PatientMedicationExpandedCollection>;
export async function list({ 
  patient_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_health_patient_medications'>): Promise<PatientMedicationCollection|PatientMedicationExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/health/patients/{patient_id}/medications', {
      params: {
        path : { patient_id,  },
        header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of PatientMedication at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_health_patient_medications'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as PatientMedicationCollection|PatientMedicationExpandedCollection;
}