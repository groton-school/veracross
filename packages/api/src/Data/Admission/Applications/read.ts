import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admission.applications:read';

export type Application = ResponseData<operations, 'read_admission_applications'>;
export type ApplicationExpanded = ResponseDataValuesExpanded<operations, 'read_admission_applications'>;

/** Read Admission: Applications */
export async function read({ 
  application_id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Application | undefined>;
export async function read({ 
  application_id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ApplicationExpanded | undefined>;
export async function read({ 
  application_id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applications'>): Promise<Application|ApplicationExpanded|undefined> {
  const { data: body, error } = await client().GET('/admission/applications/{application_id}', {
    params: { path: { application_id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Application',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_applications'>(data, value_lists);
}