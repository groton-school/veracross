import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.subjects:read';

export type Subject = ResponseData<operations, 'read_academics_subjects'>;
export type SubjectExpanded = ResponseDataValuesExpanded<operations, 'read_academics_subjects'>;

/** Read Academics: Subjects */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_subjects'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Subject | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_subjects'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<SubjectExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_subjects'>): Promise<Subject|SubjectExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/subjects/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Subject',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_subjects'>(data, value_lists);
}