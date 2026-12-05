import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'admission.config.years:read';

export type ConfigurationYear =
  | ResponseData<operations, 'read_admission_configuration_years'>
  | ResponseDataValuesExpanded<operations, 'read_admission_configuration_years'>;

/** Read Admission: Configuration - Years */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_years'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_admission_configuration_years'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_years'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_admission_configuration_years'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_configuration_years'>): Promise<ConfigurationYear | undefined> {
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