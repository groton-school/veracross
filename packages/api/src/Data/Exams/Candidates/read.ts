import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.candidates:read';

export type Candidate = ResponseData<operations, 'read_exams_candidates'>;
export type CandidateExpanded = ResponseDataValuesExpanded<operations, 'read_exams_candidates'>;

/** Read Exams: Candidates */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_candidates'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Candidate | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_candidates'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<CandidateExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_candidates'>): Promise<Candidate|CandidateExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/candidates/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Candidate',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_candidates'>(data, value_lists);
}