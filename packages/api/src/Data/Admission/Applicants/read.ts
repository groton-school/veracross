import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'admission.applicants:read';

export type Applicant =
  | ResponseData<operations, 'read_admission_applicants'>
  | ResponseDataValuesExpanded<operations, 'read_admission_applicants'>;

/** Read Admission: Applicants */
export async function read({ 
  applicant_id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applicants'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_admission_applicants'> | undefined>;
export async function read({ 
  applicant_id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applicants'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_admission_applicants'> | undefined>;
export async function read({ 
  applicant_id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_applicants'>): Promise<Applicant | undefined> {
  const { data: body, error } = await client().GET('/admission/applicants/{applicant_id}', {
    params: { path: { applicant_id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Applicant',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_applicants'>(data, value_lists);
}