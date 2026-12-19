import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.qualitative_grades:read';

export type QualitativeGrade = ResponseData<operations, 'read_academics_qualitative_grades'>;
export type QualitativeGradeExpanded = ResponseDataValuesExpanded<operations, 'read_academics_qualitative_grades'>;

/** Read Academics: Qualitative Grades */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_qualitative_grades'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<QualitativeGrade | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_qualitative_grades'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<QualitativeGradeExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_qualitative_grades'>): Promise<QualitativeGrade|QualitativeGradeExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/qualitative_grades/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving QualitativeGrade',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_qualitative_grades'>(data, value_lists);
}