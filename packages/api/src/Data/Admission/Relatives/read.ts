import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'admission.relatives:read';

export type Relative =
  | ResponseData<operations, 'read_admission_relatives'>
  | ResponseDataValuesExpanded<operations, 'read_admission_relatives'>;

/** Read Admission: Relatives */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_relatives'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_admission_relatives'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_relatives'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_admission_relatives'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_relatives'>): Promise<Relative | undefined> {
  const { data: body, error } = await client().GET('/admission/relatives/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Relative',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_relatives'>(data, value_lists);
}