import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'transcripts.student_info:read';

export type StudentInformation = ResponseData<operations, 'read_transcripts_student_information'>;
export type StudentInformationExpanded = ResponseDataValuesExpanded<operations, 'read_transcripts_student_information'>;

/** Read Transcripts: Student Information */
export async function read({ 
  person_id, 
  ...rest
}: EndpointOptions<operations, 'read_transcripts_student_information'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<StudentInformation | undefined>;
export async function read({ 
  person_id, 
  ...rest
}: EndpointOptions<operations, 'read_transcripts_student_information'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<StudentInformationExpanded | undefined>;
export async function read({ 
  person_id, 
  ...rest
}: EndpointOptions<operations, 'read_transcripts_student_information'>): Promise<StudentInformation|StudentInformationExpanded|undefined> {
  const { data: body, error } = await client().GET('/transcripts/student_info/{person_id}', {
    params: { path: { person_id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving StudentInformation',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_transcripts_student_information'>(data, value_lists);
}