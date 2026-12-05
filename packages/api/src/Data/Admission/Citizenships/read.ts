import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'admission.citizenships:read';

export type Citizenship =
  | ResponseData<operations, 'read_admission_citizenships'>
  | ResponseDataValuesExpanded<operations, 'read_admission_citizenships'>;

/** Read Admission: Citizenships */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_citizenships'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_admission_citizenships'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_citizenships'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_admission_citizenships'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_citizenships'>): Promise<Citizenship | undefined> {
  const { data: body, error } = await client().GET('/admission/citizenships/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Citizenship',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_citizenships'>(data, value_lists);
}