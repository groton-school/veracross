import { client } from '#Files/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Files-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'files:applicant_file:read';

export type ApplicantFile =
  | ResponseData<operations, 'read_admissions_applicant_files'>
  | ResponseDataValuesExpanded<operations, 'read_admissions_applicant_files'>;

/** Read Admissions: Applicant Files */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admissions_applicant_files'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_admissions_applicant_files'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admissions_applicant_files'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_admissions_applicant_files'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admissions_applicant_files'>): Promise<ApplicantFile | undefined> {
  const { data: body, error } = await client().GET('/applicant_file/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ApplicantFile',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admissions_applicant_files'>(data, value_lists);
}