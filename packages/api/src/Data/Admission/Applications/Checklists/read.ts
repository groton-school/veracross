import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'admission.applications.checklists:read';

export type ApplicationChecklist =
  | ResponseData<operations, 'read_admission_application_checklists'>
  | ResponseDataValuesExpanded<operations, 'read_admission_application_checklists'>;

/** Read Admission: Application Checklists */
export async function read({ 
  application_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_application_checklists'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_admission_application_checklists'> | undefined>;
export async function read({ 
  application_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_application_checklists'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_admission_application_checklists'> | undefined>;
export async function read({ 
  application_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_application_checklists'>): Promise<ApplicationChecklist | undefined> {
  const { data: body, error } = await client().GET('/admission/applications/{application_id}/checklists/{id}', {
    params: { path: { application_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ApplicationChecklist',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_application_checklists'>(data, value_lists);
}