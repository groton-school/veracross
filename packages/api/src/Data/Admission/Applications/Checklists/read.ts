import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.applications.checklists:read';

export type ApplicationChecklist = ResponseData<operations, 'read_admission_application_checklists'>;
export type ApplicationChecklistExpanded = ResponseDataValuesExpanded<operations, 'read_admission_application_checklists'>;

/** Read Admission: Application Checklists */
export async function read({ 
  application_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_application_checklists'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ApplicationChecklist | undefined>;
export async function read({ 
  application_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_application_checklists'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ApplicationChecklistExpanded | undefined>;
export async function read({ 
  application_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_application_checklists'>): Promise<ApplicationChecklist|ApplicationChecklistExpanded|undefined> {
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