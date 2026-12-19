import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'admissions.candidate_files:read';

export type CandidateFile = ResponseData<operations, 'read_admission_candidate_files'>;
export type CandidateFileExpanded = ResponseDataValuesExpanded<operations, 'read_admission_candidate_files'>;

/** Read Admission: Candidate Files */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_candidate_files'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<CandidateFile | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_candidate_files'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<CandidateFileExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_admission_candidate_files'>): Promise<CandidateFile|CandidateFileExpanded|undefined> {
  const { data: body, error } = await client().GET('/admissions/candidate_files/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving CandidateFile',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_admission_candidate_files'>(data, value_lists);
}