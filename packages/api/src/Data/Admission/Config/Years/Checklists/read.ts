import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.config.years.checklists:read';

export type ConfigurationChecklist = ResponseData<operations, 'read_admission_configuration_checklists'>;
export type ConfigurationChecklistExpanded = ResponseDataValuesExpanded<operations, 'read_admission_configuration_checklists'>;

/** Read Admission: Configuration - Checklists */
export async function read({ 
  school_year, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_checklists'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationChecklist | undefined>;
export async function read({ 
  school_year, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_checklists'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationChecklistExpanded | undefined>;
export async function read({ 
  school_year, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_checklists'>): Promise<ConfigurationChecklist|ConfigurationChecklistExpanded|undefined> {
  const { data: body, error } = await client().GET('/admission/config/years/{school_year}/checklists/{id}', {
    params: { path: { school_year, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ConfigurationChecklist',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_configuration_checklists'>(data, value_lists);
}