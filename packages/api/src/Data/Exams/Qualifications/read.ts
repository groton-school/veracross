import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.qualifications:read';

export type Qualification = ResponseData<operations, 'read_exams_qualifications'>;
export type QualificationExpanded = ResponseDataValuesExpanded<operations, 'read_exams_qualifications'>;

/** Read Exams: Qualifications */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_qualifications'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Qualification | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_qualifications'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<QualificationExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_qualifications'>): Promise<Qualification|QualificationExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/qualifications/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Qualification',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_qualifications'>(data, value_lists);
}