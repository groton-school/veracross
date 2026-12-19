import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.qualification_components:read';

export type QualificationComponent = ResponseData<operations, 'read_exams_qualification_components'>;
export type QualificationComponentExpanded = ResponseDataValuesExpanded<operations, 'read_exams_qualification_components'>;

/** Read Exams: Qualification Components */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_qualification_components'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<QualificationComponent | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_qualification_components'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<QualificationComponentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_qualification_components'>): Promise<QualificationComponent|QualificationComponentExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/qualification_components/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving QualificationComponent',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_qualification_components'>(data, value_lists);
}