import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.config.years:read';

export type ConfigurationYear = ResponseData<operations, 'read_admission_configuration_years'>;
export type ConfigurationYearExpanded = ResponseDataValuesExpanded<operations, 'read_admission_configuration_years'>;

/** Read Admission: Configuration - Years */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_years'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationYear | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_years'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationYearExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_years'>): Promise<ConfigurationYear|ConfigurationYearExpanded|undefined> {
  const { data: body, error } = await client().GET('/admission/config/years/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ConfigurationYear',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_configuration_years'>(data, value_lists);
}